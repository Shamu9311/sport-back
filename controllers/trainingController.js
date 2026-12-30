import TrainingSession from '../models/trainingSessionModel.js';
import Recommendation from '../models/recommendationModel.js';
import TrainingRecommendationService from '../services/trainingRecommendationService.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { InvalidInputError, normalizeDuration, normalizeField, trainingDataFromSession } from '../services/inputNormalization.js';
import { isEvidenceRagEnabled } from '../services/evidenceRetrievalService.js';
import { caffeineTotal } from '../services/caffeineSummary.js';

const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;

function validateTrainingFields(body, { requireAll = false } = {}) {
  const duration = body.duration_min ?? body.durationMin;
  if (requireAll || duration !== undefined) {
    if (normalizeDuration(duration).status !== 'ok') {
      return 'La duración debe estar entre 1 y 1440 minutos.';
    }
  }
  const start = body.start_time ?? body.startTime;
  if (requireAll || start !== undefined) {
    const timeStr = String(start ?? '').substring(0, 8);
    if (!timeStr || !TIME_RE.test(timeStr)) {
      return 'Hora de inicio inválida. Usa formato HH:MM.';
    }
  }
  const date = body.session_date ?? body.sessionDate;
  if (requireAll || date !== undefined) {
    const formatted = TrainingSession.formatDate(date);
    if (!formatted) {
      return 'Fecha de sesión inválida.';
    }
  }
  // La intensidad es obligatoria: decide qué evidencia y qué políticas se aplican. Un valor desconocido en cualquier
  // campo categórico se rechaza; nunca se guarda ni se interpreta como otro valor.
  for (const field of ['intensity', 'weather', 'type', 'sport_type']) {
    const { status } = normalizeField(field, body[field]);
    const required = field === 'intensity' && (requireAll || body[field] !== undefined);
    if (status === 'unknown' || (required && status === 'missing')) return new InvalidInputError(field, body[field]).message;
  }
  return null;
}

/**
 * Regenerar solo si cambió el VALOR de un campo que influye en las recomendaciones (antes bastaba con
 * que la clave viniera en el cuerpo: guardar sin cambios borraba y regeneraba las 4 recomendaciones).
 */
function shouldRegenerateRecommendations(current, patch) {
  if (!current) return false;
  return TrainingSession.changedRecommendationFields(current, patch).length > 0;
}

export const getUserSessions = async (req, res) => {
  try {
    const { userId } = req.params;
    const sessions = await TrainingSession.findByUserId(userId);
    return sendSuccess(res, 200, { data: sessions });
  } catch (error) {
    console.error('Error fetching training sessions:', error);
    return sendError(res, 500, 'Error al obtener sesiones de entrenamiento', error);
  }
};

export const createSession = async (req, res) => {
  try {
    const { userId, session_date, start_time, duration_min, intensity, type, weather, sport_type, notes } = req.body;

    if (!userId) {
      return sendError(res, 400, 'El ID de usuario es obligatorio');
    }
    if (parseInt(userId, 10) !== req.user.id) {
      return sendError(res, 403, 'Acceso denegado');
    }

    const validationError = validateTrainingFields(req.body, { requireAll: true });
    if (validationError) {
      return sendError(res, 400, validationError);
    }

    const session = await TrainingSession.createSession({
      userId,
      sessionDate: session_date,
      startTime: start_time,
      durationMin: normalizeDuration(duration_min).value,
      intensity,
      type,
      weather,
      sport_type,
      notes,
    });

    try {
      // Siempre los valores GUARDADOS (ya normalizados), nunca req.body: igual que al editar
      TrainingRecommendationService.generateTrainingRecommendations(
        userId,
        session.session_id,
        trainingDataFromSession(session)
      ).catch((err) => console.error('Error generando recomendaciones:', err));
    } catch (recError) {
      console.error('Error en generación de recomendaciones:', recError);
    }

    return sendSuccess(res, 201, {
      data: session,
      message: 'Sesión de entrenamiento creada correctamente.',
    });
  } catch (error) {
    console.error('Error creating training session:', error);
    return sendError(res, 500, 'Error al crear la sesión de entrenamiento', error);
  }
};

export const getSessionRecommendations = async (req, res) => {
  try {
    const { id: sessionId } = req.params;
    const userId = req.user.id;

    // Estado y lista de la misma instantánea (el de req.trainingSession se leyó antes y puede estar superado)
    const { status, note, recommendations } = await TrainingRecommendationService.getTrainingSessionRecommendations(
      userId,
      sessionId
    );

    // meta solo se informa en Evidence RAG: permite al frontend distinguir "generando" de "sin evidencia suficiente"
    const meta = status
      ? { recommendation_status: status, recommendation_note: note || null,
        caffeine_total: caffeineTotal(recommendations) }
      : undefined;
    return sendSuccess(res, 200, { data: recommendations, ...(meta ? { meta } : {}) });
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return sendError(res, 500, 'Error al obtener recomendaciones de la sesión', error);
  }
};

export const getSession = async (req, res) => {
  try {
    return sendSuccess(res, 200, { data: req.trainingSession });
  } catch (error) {
    console.error('Error fetching training session:', error);
    return sendError(res, 500, 'Error al obtener la sesión de entrenamiento', error);
  }
};

export const updateSession = async (req, res) => {
  try {
    const sessionId = req.params.id;
    const patch = { ...req.body };
    delete patch.userId;

    const validationError = validateTrainingFields(patch, { requireAll: false });
    if (validationError) {
      return sendError(res, 400, validationError);
    }

    // Estado previo (lo carga requireTrainingSessionOwner) para comparar valores reales
    const currentSession = req.trainingSession || (await TrainingSession.findById(sessionId));
    const regenerate = shouldRegenerateRecommendations(currentSession, patch);

    const updatedSession = await TrainingSession.updateSession(sessionId, patch);
    let recommendationsRegenerating = false;

    if (regenerate) {
      recommendationsRegenerating = true;
      // 'pending' ANTES de borrar y en la misma transacción: el estado nunca dice 'ready' con la lista ya vacía
      const status = isEvidenceRagEnabled() ? 'pending' : null;
      await Recommendation.resetForRegeneration(sessionId, status);
      Object.assign(updatedSession, { recommendation_status: status, recommendation_note: null });
      const userId = req.user.id;
      TrainingRecommendationService.generateTrainingRecommendations(userId, sessionId, trainingDataFromSession(updatedSession))
        .catch((err) => console.error('Error regenerando recomendaciones:', err));
    }

    return sendSuccess(res, 200, {
      data: updatedSession,
      recommendationsRegenerating,
      message: 'Sesión de entrenamiento actualizada correctamente.',
    });
  } catch (error) {
    console.error('Error updating training session:', error);
    if (error.statusCode === 404) {
      return sendError(res, 404, 'Sesión no encontrada');
    }
    return sendError(res, 500, 'Error al actualizar la sesión de entrenamiento', error);
  }
};

export const deleteSession = async (req, res) => {
  try {
    const sessionId = req.params.id;
    await TrainingSession.deleteSession(sessionId);
    return sendSuccess(res, 200, { message: 'Sesión de entrenamiento eliminada correctamente.' });
  } catch (error) {
    console.error('Error deleting training session:', error);
    return sendError(res, 500, 'Error al eliminar la sesión de entrenamiento', error);
  }
};
