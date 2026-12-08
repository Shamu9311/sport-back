/**
 * Formato unificado de errores API: { success: false, message, details? }
 */
export function sendError(res, status, message, err = null) {
  const body = { success: false, message: message || 'Error en la solicitud' };
  // El detalle técnico solo se expone en desarrollo explícito (nunca en producción ni en entornos sin NODE_ENV)
  if (process.env.NODE_ENV === 'development' && err?.message) {
    body.details = err.message;
  }
  return res.status(status).json(body);
}

export function sendSuccess(res, status, payload = {}) {
  return res.status(status).json({ success: true, ...payload });
}
