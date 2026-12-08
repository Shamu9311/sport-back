import bcrypt from 'bcryptjs';
import User from '../models/userModel.js';
import { withTransaction } from '../config/db.js';
import { sendError } from '../utils/apiResponse.js';
import { signAuthToken, revokeUserTokens, invalidateTokenVersionCache } from '../services/authTokenService.js';

const BCRYPT_COST = 10;
// Hash de una contraseña aleatoria: se compara cuando el email no existe para igualar el tiempo de respuesta
// (evita distinguir por tiempos si una cuenta existe).
const DUMMY_HASH = bcrypt.hashSync(`dummy-${Math.random()}`, BCRYPT_COST);

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_BYTES = 72; // bcrypt ignora lo que pasa de 72 bytes
const USERNAME_RE = /^[\p{L}\p{N}_.-]{3,30}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Política de contraseña del servidor. Devuelve un mensaje de error o null. */
export function validatePassword(password) {
  if (typeof password !== 'string' || password.length < PASSWORD_MIN_LENGTH) {
    return `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres`;
  }
  if (Buffer.byteLength(password, 'utf8') > PASSWORD_MAX_BYTES) {
    return `La contraseña no puede superar ${PASSWORD_MAX_BYTES} bytes`;
  }
  if (!/[A-Za-zÀ-ÿ]/.test(password) || !/\d/.test(password)) {
    return 'La contraseña debe incluir al menos una letra y un número';
  }
  return null;
}

export function validateUsername(username) {
  if (typeof username !== 'string' || !USERNAME_RE.test(username.trim())) {
    return 'El nombre de usuario debe tener entre 3 y 30 caracteres (letras, números, punto, guion o guion bajo)';
  }
  return null;
}

const publicUser = (u) => ({ id: u.user_id, username: u.username, email: u.email, created_at: u.created_at });

export const register = async (req, res) => {
  try {
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : req.body?.username;
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : req.body?.email;
    const { password } = req.body || {};

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: 'Todos los campos son requeridos' });
    }
    if (typeof email !== 'string' || email.length > 254 || !EMAIL_RE.test(email)) {
      return res.status(400).json({ success: false, message: 'Formato de email inválido' });
    }
    const usernameError = validateUsername(username);
    if (usernameError) return res.status(400).json({ success: false, message: usernameError });
    const passwordError = validatePassword(password);
    if (passwordError) return res.status(400).json({ success: false, message: passwordError });

    // Se mantienen los mensajes específicos de duplicado por usabilidad (decisión documentada: B6)
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'El correo ya está registrado' });
    }
    const existingUsername = await User.findByUsername(username);
    if (existingUsername) {
      return res.status(409).json({ success: false, message: 'El nombre de usuario ya está en uso' });
    }

    const hashedPassword = await bcrypt.hash(password, BCRYPT_COST);
    const newUser = await User.create({ username, email, password: hashedPassword });

    return res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      user: publicUser(newUser),
    });
  } catch (error) {
    console.error('Error en register:', error);
    return sendError(res, 500, 'Error en el servidor', error);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
      return sendError(res, 400, 'Email y contraseña son obligatorios');
    }

    const user = await User.findByEmail(email.trim());
    // Siempre se ejecuta una comparación bcrypt, exista o no la cuenta (mismo tiempo de respuesta)
    const passwordOk = await bcrypt.compare(password, user?.password || DUMMY_HASH);
    if (!user || !passwordOk) {
      return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
    }

    return res.status(200).json({
      success: true,
      message: 'Inicio de sesión exitoso',
      user: publicUser(user),
      token: signAuthToken(user),
    });
  } catch (error) {
    console.error('Error en login:', error);
    return sendError(res, 500, 'Error en el servidor', error);
  }
};

/** Cierra la sesión en todos los dispositivos: revoca todos los JWT emitidos para el usuario. */
export const logoutAll = async (req, res) => {
  try {
    await revokeUserTokens(req.user.id);
    return res.status(200).json({ success: true, message: 'Sesión cerrada en todos los dispositivos' });
  } catch (error) {
    console.error('Error en logoutAll:', error);
    return sendError(res, 500, 'Error en el servidor', error);
  }
};

/** Cambio de contraseña: exige la actual, aplica la política y revoca los demás tokens (devuelve uno nuevo). */
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword) {
      return sendError(res, 400, 'La contraseña actual y la nueva son obligatorias');
    }
    const passwordError = validatePassword(newPassword);
    if (passwordError) return sendError(res, 400, passwordError);
    if (currentPassword === newPassword) return sendError(res, 400, 'La nueva contraseña debe ser distinta de la actual');

    const user = await User.findById(req.user.id);
    if (!user || !(await bcrypt.compare(String(currentPassword), user.password))) {
      // 403 (no 401): el token es válido; un 401 haría que el cliente cerrara la sesión
      return sendError(res, 403, 'La contraseña actual no es correcta');
    }
    const hashed = await bcrypt.hash(newPassword, BCRYPT_COST);
    const updated = await withTransaction(async (client) => {
      const { rows } = await client.query(
        `UPDATE users SET password = $1, token_version = token_version + 1 WHERE user_id = $2
         RETURNING user_id, username, email, created_at, token_version`,
        [hashed, req.user.id]
      );
      return rows[0];
    });
    invalidateTokenVersionCache(req.user.id);
    return res.status(200).json({
      success: true,
      message: 'Contraseña actualizada. Se cerró la sesión en los demás dispositivos.',
      user: publicUser(updated),
      token: signAuthToken(updated),
    });
  } catch (error) {
    console.error('Error en changePassword:', error);
    return sendError(res, 500, 'Error en el servidor', error);
  }
};

/** Eliminación de la cuenta y de todos sus datos (derecho de supresión). Exige confirmar la contraseña. */
export const deleteAccount = async (req, res) => {
  try {
    const { password } = req.body || {};
    if (!password) return sendError(res, 400, 'Confirma tu contraseña para eliminar la cuenta');

    const user = await User.findById(req.user.id);
    if (!user || !(await bcrypt.compare(String(password), user.password))) {
      return sendError(res, 403, 'La contraseña no es correcta');
    }
    await withTransaction(async (client) => {
      // Las tablas sin ON DELETE CASCADE hacia users se vacían explícitamente (las evidencias y alternativas
      // de cada recomendación sí caen en cascada).
      await client.query('DELETE FROM recommendations WHERE user_id = $1', [req.user.id]);
      await client.query('DELETE FROM training_sessions WHERE user_id = $1', [req.user.id]);
      await client.query('DELETE FROM users WHERE user_id = $1', [req.user.id]);
    });
    invalidateTokenVersionCache(req.user.id);
    return res.status(200).json({ success: true, message: 'Cuenta eliminada' });
  } catch (error) {
    console.error('Error en deleteAccount:', error);
    return sendError(res, 500, 'Error en el servidor', error);
  }
};
