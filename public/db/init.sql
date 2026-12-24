-- Schéma initial (équivalent de src/db/schema.ts). Exécuté au premier démarrage de PostgreSQL.
CREATE TABLE IF NOT EXISTS aid_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking varchar(20) NOT NULL UNIQUE,
  need_type varchar(20) NOT NULL,
  province varchar(80) NOT NULL,
  payload_enc text NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'received',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor varchar(80) NOT NULL,
  action varchar(80) NOT NULL,
  object_id varchar(80),
  created_at timestamptz NOT NULL DEFAULT now()
);
