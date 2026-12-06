-- ============================================================
-- Seagull Inflatables — Service Requests Schema
-- Run in Supabase SQL Editor (public schema)
-- Requires: customers and vessels tables already exist
-- ============================================================

CREATE TABLE IF NOT EXISTS service_requests (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at    TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at    TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  contact_name  TEXT        NOT NULL,
  contact_email TEXT,
  contact_phone TEXT,
  vessel_name   TEXT,
  customer_id   UUID        REFERENCES customers(id)  ON DELETE SET NULL,
  vessel_id     UUID        REFERENCES vessels(id)    ON DELETE SET NULL,
  service_type  TEXT        NOT NULL CHECK (service_type IN ('tender_inflatables','lsa','fire_suppression','other')),
  description   TEXT,
  status        TEXT        NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','pending','in_progress','completed','delivered'))
);

CREATE TABLE IF NOT EXISTS service_request_notes (
  id                 UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at         TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  service_request_id UUID        NOT NULL REFERENCES service_requests(id) ON DELETE CASCADE,
  note               TEXT        NOT NULL,
  author             TEXT        NOT NULL DEFAULT 'Admin'
);

CREATE OR REPLACE FUNCTION update_service_requests_updated_at()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = NOW(); RETURN NEW; END; $$ LANGUAGE plpgsql;

CREATE TRIGGER service_requests_updated_at
  BEFORE UPDATE ON service_requests
  FOR EACH ROW EXECUTE FUNCTION update_service_requests_updated_at();

ALTER TABLE service_requests       ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_request_notes  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "authenticated_all_service_requests" ON service_requests       FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "authenticated_all_notes"            ON service_request_notes  FOR ALL TO authenticated USING (true) WITH CHECK (true);
