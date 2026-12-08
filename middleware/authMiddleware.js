// middleware/authMiddleware.js — Autenticación por JWT (Authorization: Bearer <token>).
//
// Verifica la firma con el algoritmo fijado (HS256) y que el token no haya sido revocado: su claim "tv" debe
// coincidir con users.token_version (logout global, cambio de contraseña o cuenta eliminada lo invalidan).
import { verifyAuthToken, getTokenVersion } from '../services/authTokenService.js';

const deny = (res, message) => res.status(401).json({ success: false, message });

const authMiddleware = async (req, res, next) => {
  const authHeader = req.header('Authorization');
  if (!authHeader) return deny(res, 'Acceso denegado. No se proporcionó token.');

  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer' || !parts[1]) {
    return deny(res, 'Acceso denegado. Formato de token inválido. Debe ser "Bearer <token>".');
  }

  let decoded;
  try {
    decoded = verifyAuthToken(parts[1]);
  } catch (error) {
    if (error.name === 'TokenExpiredError') return deny(res, 'Token expirado.');
    return deny(res, 'Token inválido.');
  }

  const userId = Number(decoded?.id);
  if (!Number.isInteger(userId) || userId <= 0) return deny(res, 'Token inválido.');

  try {
    const current = await getTokenVersion(userId);
    if (current === null) return deny(res, 'La cuenta ya no existe.');
    if (Number(decoded.tv ?? 0) !== current) return deny(res, 'Sesión cerrada. Inicia sesión de nuevo.');
  } catch (error) {
    console.error('authMiddleware: no se pudo comprobar la versión del token:', error.message);
    return res.status(503).json({ success: false, message: 'Servicio no disponible. Intenta de nuevo.' });
  }

  req.user = { ...decoded, id: userId };
  return next();
};

export default authMiddleware;
