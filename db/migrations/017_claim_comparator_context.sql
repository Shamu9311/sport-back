-- 017_claim_comparator_context.sql — Contrato v1.3: pregunta científica del claim y evidencia de contexto
--
-- comparator y outcome_domain permiten saber QUÉ pregunta responde un claim (frente a qué se compara y en qué
-- dominio de resultado). Un resultado neutral que compara formatos de consumo no es evidencia contra la eficacia
-- del nutriente: el recomendador solo penaliza la evidencia neutral/negativa que compara con placebo o sin ingesta
-- en el mismo dominio. La evidencia que matiza sin penalizar se registra con el rol 'context'.
-- Migración aditiva: no modifica ni borra datos existentes (los claims ya ingeridos quedan con NULL).

ALTER TABLE evidence_claims
  ADD COLUMN comparator text CHECK (comparator IN
    ('placebo_or_none', 'other_form', 'other_dose', 'other_timing', 'other_formulation', 'not_applicable')),
  ADD COLUMN outcome_domain text CHECK (outcome_domain IN
    ('performance', 'metabolic', 'gi_tolerance', 'recovery', 'hydration', 'body_composition', 'health', 'not_applicable'));

COMMENT ON COLUMN evidence_claims.comparator IS
  'v1.3: frente a qué compara el claim (placebo_or_none = eficacia; other_form = formatos de consumo; …). NULL = no declarado.';
COMMENT ON COLUMN evidence_claims.outcome_domain IS
  'v1.3: dominio del resultado (rendimiento, metabólico, tolerancia GI, recuperación…). NULL = no declarado.';

-- Rol 'context': evidencia que matiza la recomendación sin penalizarla (p. ej. comparación de formatos)
ALTER TABLE recommendation_evidence DROP CONSTRAINT recommendation_evidence_role_check;
ALTER TABLE recommendation_evidence ADD CONSTRAINT recommendation_evidence_role_check
  CHECK (role IN ('supports', 'caveat', 'context', 'dose_reference', 'usage_constraint'));
