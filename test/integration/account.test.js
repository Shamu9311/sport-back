import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../../app.js';
import pool from '../../config/db.js';
import { resetUserData, countRows } from '../db/resetTestDb.js';
import { authHeader, createUserAndLogin, loginUser, registerUser, TEST_PASSWORD } from '../helpers/authHelpers.js';
import { validProfilePayload, validTrainingPayload, waitForRecommendations } from '../helpers/requestHelpers.js';

describe('Cuenta: política de contraseñas, revocación de sesión, cambio de contraseña y eliminación', () => {
  beforeEach(async () => {
    await resetUserData();
  });
  afterAll(async () => {
    await resetUserData();
  });

  it('el registro rechaza contraseñas débiles y nombres de usuario inválidos', async () => {
    const weak = await registerUser({ password: 'abc' });
    expect(weak.response.status).toBe(400);
    const noDigit = await registerUser({ password: 'solamenteletras' });
    expect(noDigit.response.status).toBe(400);
    const badName = await registerUser({ username: 'a b' });
    expect(badName.response.status).toBe(400);
  });

  it('el token emitido usa HS256 y lleva la versión de token', async () => {
    const { token } = await createUserAndLogin();
    const decoded = jwt.decode(token, { complete: true });
    expect(decoded.header.alg).toBe('HS256');
    expect(decoded.payload.tv).toBe(0);
  });

  it('logout-all revoca los tokens emitidos', async () => {
    const { token } = await createUserAndLogin();
    await request(app).get('/api/profile').set(authHeader(token));
    const out = await request(app).post('/api/auth/logout-all').set(authHeader(token));
    expect(out.status).toBe(200);
    const after = await request(app).get('/api/recommendations/saved').set(authHeader(token));
    expect(after.status).toBe(401);
    expect(after.body.message).toMatch(/Sesión cerrada/);
  });

  it('cambio de contraseña: exige la actual, revoca el token anterior y devuelve uno nuevo', async () => {
    const { token, credentials } = await createUserAndLogin();
    const wrong = await request(app).put('/api/auth/password').set(authHeader(token))
      .send({ currentPassword: 'Incorrecta123', newPassword: 'NuevaClave456' });
    expect(wrong.status).toBe(403);
    const weak = await request(app).put('/api/auth/password').set(authHeader(token))
      .send({ currentPassword: TEST_PASSWORD, newPassword: 'corta' });
    expect(weak.status).toBe(400);

    const ok = await request(app).put('/api/auth/password').set(authHeader(token))
      .send({ currentPassword: TEST_PASSWORD, newPassword: 'NuevaClave456' });
    expect(ok.status).toBe(200);
    expect(ok.body.token).toBeTruthy();
    expect(jwt.decode(ok.body.token).tv).toBe(1);

    expect((await request(app).get('/api/recommendations/saved').set(authHeader(token))).status).toBe(401);
    expect((await request(app).get('/api/recommendations/saved').set(authHeader(ok.body.token))).status).toBe(200);
    expect((await loginUser(credentials.email, TEST_PASSWORD)).status).toBe(401);
    expect((await loginUser(credentials.email, 'NuevaClave456')).status).toBe(200);
  });

  it('eliminar la cuenta exige la contraseña y borra todos los datos del usuario', async () => {
    const { token, user } = await createUserAndLogin();
    const other = await createUserAndLogin();
    await request(app).post(`/api/profile/${user.id}/profile`).set(authHeader(token)).send(validProfilePayload());
    const training = await request(app).post('/api/training').set(authHeader(token)).send(validTrainingPayload(user.id));
    expect(training.status).toBe(201);
    // Se espera a que terminen las recomendaciones en segundo plano (FK sin cascada hacia users)
    await waitForRecommendations(token, training.body.data.session_id, { minCount: 4 });
    expect(Number((await pool.query('SELECT count(*) FROM recommendations WHERE user_id = $1', [user.id])).rows[0].count)).toBeGreaterThan(0);

    const wrong = await request(app).delete('/api/auth/account').set(authHeader(token)).send({ password: 'Mala12345' });
    expect(wrong.status).toBe(403);

    const del = await request(app).delete('/api/auth/account').set(authHeader(token)).send({ password: TEST_PASSWORD });
    expect(del.status).toBe(200);

    const { rows } = await pool.query(
      `SELECT (SELECT count(*) FROM users WHERE user_id = $1)::int AS u,
              (SELECT count(*) FROM training_sessions WHERE user_id = $1)::int AS t,
              (SELECT count(*) FROM recommendations WHERE user_id = $1)::int AS r,
              (SELECT count(*) FROM user_profiles WHERE user_id = $1)::int AS p`,
      [user.id]
    );
    expect(rows[0]).toEqual({ u: 0, t: 0, r: 0, p: 0 });
    expect(await countRows('users')).toBe(1);

    const after = await request(app).get('/api/recommendations/saved').set(authHeader(token));
    expect(after.status).toBe(401);
    expect((await request(app).get('/api/recommendations/saved').set(authHeader(other.token))).status).toBe(200);
  });

  it('en errores 500 no se exponen detalles internos fuera de development', async () => {
    const { token } = await createUserAndLogin();
    const res = await request(app).get('/api/training/abc').set(authHeader(token));
    expect(res.body.details).toBeUndefined();
  });
});
