-- 019_user_token_version.sql — Revocación de JWT por usuario
--
-- Cada JWT lleva la versión de token del usuario (claim "tv"). Al cerrar sesión en todos los dispositivos,
-- cambiar la contraseña o eliminar la cuenta, la versión se incrementa y todos los tokens emitidos antes
-- dejan de ser válidos. Los tokens antiguos sin "tv" equivalen a la versión 0.
-- Migración aditiva: no modifica datos existentes.

ALTER TABLE users ADD COLUMN token_version integer NOT NULL DEFAULT 0 CHECK (token_version >= 0);

COMMENT ON COLUMN users.token_version IS
  'Versión de los JWT del usuario: incrementarla revoca todos los tokens emitidos (logout global, cambio de contraseña).';
