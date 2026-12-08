import express from 'express';
import rateLimit from 'express-rate-limit';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  requireMatchingUserId,
  requireTrainingSessionOwner,
} from '../middleware/ownershipMiddleware.js';
import {
  getUserSessions,
  createSession,
  getSessionRecommendations,
  getSession,
  updateSession,
  deleteSession,
} from '../controllers/trainingController.js';

const router = express.Router();

// Crear/editar un entrenamiento dispara la generación de recomendaciones (LLM): límite por usuario autenticado.
const trainingWriteLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_TRAINING || '20', 10),
  keyGenerator: (req) => `user:${req.user.id}`,
  message: { success: false, message: 'Has registrado demasiados entrenamientos seguidos. Intenta en unos minutos.' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.get('/user/:userId', authMiddleware, requireMatchingUserId('userId'), getUserSessions);
router.post('/', authMiddleware, trainingWriteLimiter, createSession);
router.get('/:id/recommendations', authMiddleware, requireTrainingSessionOwner, getSessionRecommendations);
router.get('/:id', authMiddleware, requireTrainingSessionOwner, getSession);
router.put('/:id', authMiddleware, trainingWriteLimiter, requireTrainingSessionOwner, updateSession);
router.delete('/:id', authMiddleware, requireTrainingSessionOwner, deleteSession);

export default router;
