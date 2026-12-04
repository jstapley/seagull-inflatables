-- ============================================================
-- Gully Admin Portal — Supabase Schema
-- Run in Supabase SQL Editor (public schema)
-- ============================================================

-- Customers
CREATE TABLE IF NOT EXISTS customers (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  email       text,
  phone       text,
  company     text,
  notes       text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Vessels
CREATE TABLE IF NOT EXISTS vessels (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name            text NOT NULL,
  vessel_type     text,
  registration    text,
  make            text,
  model           text,
  year            integer,
  length_ft       numeric(6,1),
  owner_id        uuid REFERENCES customers(id) ON DELETE SET NULL,
  notes           text,
  created_at      timestamptz NOT NULL DEFAULT now()
);

-- Blog posts
CREATE TABLE IF NOT EXISTS blog_posts (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title            text NOT NULL,
  slug             text NOT NULL UNIQUE,
  content          text NOT NULL,
  excerpt          text,
  featured_image   text,
  author           text NOT NULL DEFAULT 'Seagull Inflatables Team',
  status           text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  meta_title       text,
  meta_description text,
  tags             jsonb NOT NULL DEFAULT '[]',
  raw_content      text,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  published_at     timestamptz
);

-- Auto-update updated_at on blog_posts
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- RLS: enable and allow authenticated users full access
ALTER TABLE customers  ENABLE ROW LEVEL SECURITY;
ALTER TABLE vessels    ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated full access" ON customers  FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated full access" ON vessels    FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated full access" ON blog_posts FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Public read for published blog posts
CREATE POLICY "Public read published posts" ON blog_posts FOR SELECT TO anon USING (status = 'published');
