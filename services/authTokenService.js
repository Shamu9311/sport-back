// services/authTokenService.js — Emisión y revocación de JWT.
//
// - Algoritmo fijo (HS256) al firmar y al verificar.
// - Claim "tv" = users.token_version. Incrementar la versión revoca todos los tokens del usuario.
// - La versión se cachea en memoria unos segundos para no consultar la BD en cada petición; las operaciones
//   que revocan (logout global, cambio de contraseña, borrado de cuenta) invalidan la caché al instante.
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/appConfig.js';

export const JWT_ALGORITHM = 'HS256';
const CACHE_TTL_MS = Number(process.env.TOKEN_VERSION_CACHE_MS || 30000);
const cache = new Map(); // userId → { version, expiresAt } (version = null si el usuario no existe)

export function signAuthToken(user) {
  return jwt.sign(
    { id: user.user_id, email: user.email, tv: user.token_version ?? 0 },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN, algorithm: JWT_ALGORITHM }
  );
}

export function verifyAuthToken(token) {
  return jwt.verify(token, JWT_SECRET, { algorithms: [JWT_ALGORITHM] });
}

/** Versión vigente de los tokens del usuario (null si el usuario ya no existe). */
export async function getTokenVersion(userId, { client = pool } = {}) {
  const hit = cache.get(userId);
  if (hit && hit.expiresAt > Date.now()) return hit.version;
  const { rows } = await client.query('SELECT token_version FROM users WHERE user_id = $1', [userId]);
  const version = rows.length ? Number(rows[0].token_version) : null;
  cache.set(userId, { version, expiresAt: Date.now() + CACHE_TTL_MS });
  return version;
}

/** Incrementa la versión (revoca todos los tokens del usuario) y devuelve la nueva. */
export async function revokeUserTokens(userId, { client = pool } = {}) {
  const { rows } = await client.query(
    'UPDATE users SET token_version = token_version + 1 WHERE user_id = $1 RETURNING token_version',
    [userId]
  );
  invalidateTokenVersionCache(userId);
  return rows.length ? Number(rows[0].token_version) : null;
}

export function invalidateTokenVersionCache(userId) {
  if (userId == null) cache.clear();
  else cache.delete(userId);
}
