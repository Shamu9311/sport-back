import { describe, it, expect, vi, beforeEach } from 'vitest';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import request from 'supertest';

vi.mock('../../models/userModel.js', () => ({
  default: {
    findByEmail: vi.fn(),
    findByUsername: vi.fn(),
    create: vi.fn(),
  },
}));

import User from '../../models/userModel.js';
import { register, login, validatePassword, validateUsername } from '../../controllers/authController.js';
import authMiddleware from '../../middleware/authMiddleware.js';

function mockRes() {
  const res = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
}

describe('Autenticación - unitarias', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('registro válido devuelve 201', async () => {
    User.findByEmail.mockResolvedValue(null);
    User.findByUsername.mockResolvedValue(null);
    User.create.mockResolvedValue({
      user_id: 1,
      username: 'testuser',
      email: 'valid@test.local',
      created_at: new Date().toISOString(),
    });

    const req = {
      body: { username: 'testuser', email: 'valid@test.local', password: 'Secret123!' },
    };
    const res = mockRes();

    await register(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json.mock.calls[0][0].success).toBe(true);
    expect(User.create).toHaveBeenCalled();
    const hashed = User.create.mock.calls[0][0].password;
    expect(hashed).toMatch(/^\$2b\$/);
  });

  it('email inválido devuelve 400', async () => {
    const req = { body: { username: 'u', email: 'bad-email', password: 'x' } };
    const res = mockRes();
    await register(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('email duplicado devuelve 409', async () => {
    User.findByEmail.mockResolvedValue({ user_id: 99 });
    const req = { body: { username: 'dupmail', email: 'dup@test.local', password: 'Secret123!' } };
    const res = mockRes();
    await register(req, res);
    expect(res.status).toHaveBeenCalledWith(409);
  });

  it('usuario duplicado devuelve 409', async () => {
    User.findByEmail.mockResolvedValue(null);
    User.findByUsername.mockResolvedValue({ user_id: 99 });
    const req = { body: { username: 'dup', email: 'ok@test.local', password: 'Secret123!' } };
    const res = mockRes();
    await register(req, res);
    expect(res.status).toHaveBeenCalledWith(409);
  });

  it('hash de contraseña usa bcrypt costo 10', async () => {
    const hash = await bcrypt.hash('Secret123!', 10);
    expect(hash.startsWith('$2b$')).toBe(true);
    expect(await bcrypt.compare('Secret123!', hash)).toBe(true);
  });

  it('login correcto devuelve token JWT', async () => {
    const hash = await bcrypt.hash('Secret123!', 10);
    User.findByEmail.mockResolvedValue({
      user_id: 5,
      username: 'loginuser',
      email: 'login@test.local',
      password: hash,
      created_at: new Date().toISOString(),
    });

    const req = { body: { email: 'login@test.local', password: 'Secret123!' } };
    const res = mockRes();
    await login(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    const body = res.json.mock.calls[0][0];
    expect(body.token).toBeTruthy();
    const decoded = jwt.verify(body.token, process.env.JWT_SECRET);
    expect(decoded.id).toBe(5);
    expect(decoded.email).toBe('login@test.local');
  });

  it('contraseña incorrecta devuelve 401', async () => {
    const hash = await bcrypt.hash('Secret123!', 10);
    User.findByEmail.mockResolvedValue({ user_id: 1, password: hash });
    const req = { body: { email: 'login@test.local', password: 'wrong' } };
    const res = mockRes();
    await login(req, res);
    expect(res.status).toHaveBeenCalledWith(401);
  });

  it('política de contraseña: 8–72 bytes, con letra y número', () => {
    expect(validatePassword('corta1')).toMatch(/al menos 8/);
    expect(validatePassword('solotexto')).toMatch(/letra y un número/);
    expect(validatePassword('12345678')).toMatch(/letra y un número/);
    expect(validatePassword('a1'.repeat(37))).toMatch(/72 bytes/);
    expect(validatePassword('Secret123')).toBeNull();
  });

  it('política de nombre de usuario', () => {
    expect(validateUsername('ab')).toBeTruthy();
    expect(validateUsername('con espacio')).toBeTruthy();
    expect(validateUsername('<script>')).toBeTruthy();
    expect(validateUsername('María_92')).toBeNull();
  });

  it('registro con contraseña débil devuelve 400 sin consultar la BD', async () => {
    const req = { body: { username: 'valido', email: 'weak@test.local', password: 'x' } };
    const res = mockRes();
    await register(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(User.findByEmail).not.toHaveBeenCalled();
  });

  it('login con email inexistente devuelve 401 (comparación ficticia, mismo mensaje)', async () => {
    User.findByEmail.mockResolvedValue(null);
    const compare = vi.spyOn(bcrypt, 'compare');
    const res = mockRes();
    await login({ body: { email: 'nadie@test.local', password: 'Secret123!' } }, res);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json.mock.calls[0][0].message).toBe('Credenciales inválidas');
    expect(compare).toHaveBeenCalledTimes(1);
    compare.mockRestore();
  });

  it('el token de login lleva HS256 y la versión de token', async () => {
    const hash = await bcrypt.hash('Secret123!', 10);
    User.findByEmail.mockResolvedValue({ user_id: 7, email: 'v@test.local', password: hash, token_version: 3 });
    const res = mockRes();
    await login({ body: { email: 'v@test.local', password: 'Secret123!' } }, res);
    const token = res.json.mock.calls[0][0].token;
    expect(jwt.decode(token, { complete: true }).header.alg).toBe('HS256');
    expect(jwt.decode(token).tv).toBe(3);
  });

  it('token firmado con otro algoritmo es rechazado', () => {
    const hs512 = jwt.sign({ id: 1 }, process.env.JWT_SECRET, { algorithm: 'HS512' });
    const res = mockRes();
    const next = vi.fn();
    authMiddleware({ header: () => `Bearer ${hs512}` }, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('token inválido es rechazado por middleware', () => {
    const req = { header: () => 'Bearer invalid.token.here' };
    const res = mockRes();
    const next = vi.fn();
    authMiddleware(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('token expirado es rechazado por middleware', () => {
    const expired = jwt.sign({ id: 1, email: 'x@test.local' }, process.env.JWT_SECRET, {
      expiresIn: '-1s',
    });
    const req = { header: () => `Bearer ${expired}` };
    const res = mockRes();
    const next = vi.fn();
    authMiddleware(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json.mock.calls[0][0].message).toMatch(/expirado/i);
  });
});
