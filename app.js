import './config/appConfig.js';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { getCorsOptions } from './config/appConfig.js';
import pool from './config/db.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import productRoutes from './routes/productRoutes.js';
import recommendationRoutes from './routes/recommendations.js';
import trainingRoutes from './routes/trainingRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';

const app = express();

// Detrás de un proxy inverso (Render, Railway, Nginx…) hay que confiar en él para que el rate limiting use la IP
// real del cliente y no la del proxy. TRUST_PROXY: número de saltos (p. ej. 1), "true", o lista de IPs/subredes.
// Sin definir = no se confía en X-Forwarded-For (seguro por defecto en desarrollo local).
const trustProxy = process.env.TRUST_PROXY?.trim();
if (trustProxy) {
  if (/^\d+$/.test(trustProxy)) app.set('trust proxy', Number(trustProxy));
  else if (trustProxy === 'true') app.set('trust proxy', true);
  else if (trustProxy !== 'false') app.set('trust proxy', trustProxy);
}

app.use(helmet());
app.use(cors(getCorsOptions()));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_GLOBAL || '200', 10),
  message: { success: false, message: 'Demasiadas solicitudes. Intenta más tarde.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(globalLimiter);

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.status(200).json({ success: true, status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Health check failed:', error);
    return res.status(503).json({ success: false, status: 'error', database: 'disconnected' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/products', productRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/training', trainingRoutes);
app.use('/api/notifications', notificationRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
