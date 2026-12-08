import express from 'express';
import rateLimit from 'express-rate-limit';
import authMiddleware from '../middleware/authMiddleware.js';
import { register, login, logoutAll, changePassword, deleteAccount } from '../controllers/authController.js';

const router = express.Router();

// Rate limiting para prevenir fuerza bruta en auth
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: parseInt(process.env.RATE_LIMIT_MAX_AUTH || '10', 10),
  message: {
    success: false,
    message: 'Demasiados intentos. Intenta de nuevo en 15 minutos.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);

// Operaciones de cuenta (requieren sesión). Las que verifican la contraseña también pasan por el limitador.
router.post('/logout-all', authMiddleware, logoutAll);
router.put('/password', authMiddleware, authLimiter, changePassword);
router.delete('/account', authMiddleware, authLimiter, deleteAccount);

export default router;
