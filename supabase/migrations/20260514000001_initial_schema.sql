-- MyGradHub Initial Schema

-- ── graduation_profiles ──────────────────────────────────────────────────────
CREATE TABLE graduation_profiles (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  slug             TEXT UNIQUE NOT NULL,
  graduate_name    TEXT NOT NULL,
  school           TEXT NOT NULL,
  graduation_year  INTEGER NOT NULL CHECK (graduation_year BETWEEN 2000 AND 2040),
  city             TEXT NOT NULL,
  personal_note    TEXT,
  whats_next       TEXT,
  visibility       TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
  passcode_hash    TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── photos ───────────────────────────────────────────────────────────────────
CREATE TABLE photos (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id     UUID REFERENCES graduation_profiles(id) ON DELETE CASCADE NOT NULL,
  storage_path   TEXT NOT NULL,
  public_url     TEXT NOT NULL,
  display_order  INTEGER NOT NULL DEFAULT 0,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── vendors ──────────────────────────────────────────────────────────────────
CREATE TABLE vendors (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name               TEXT NOT NULL,
  category           TEXT NOT NULL CHECK (category IN ('Photographer','Florist','Catering','Venue','Cake','Music')),
  city               TEXT NOT NULL,
  specialty_tags     TEXT[] NOT NULL DEFAULT '{}',
  bio                TEXT,
  email              TEXT,
  phone              TEXT,
  address            TEXT,
  years_in_business  INTEGER,
  visible            BOOLEAN NOT NULL DEFAULT TRUE,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── vendor_photos ─────────────────────────────────────────────────────────────
CREATE TABLE vendor_photos (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id      UUID REFERENCES vendors(id) ON DELETE CASCADE NOT NULL,
  storage_path   TEXT NOT NULL,
  public_url     TEXT NOT NULL,
  display_order  INTEGER NOT NULL DEFAULT 0,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── bookmarks ────────────────────────────────────────────────────────────────
CREATE TABLE bookmarks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  vendor_id   UUID REFERENCES vendors(id) ON DELETE CASCADE NOT NULL,
  note        TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, vendor_id)
);

-- ── inquiries ────────────────────────────────────────────────────────────────
-- vendor_id is nullable so inquiries persist after vendor deletion
CREATE TABLE inquiries (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vendor_id     UUID REFERENCES vendors(id) ON DELETE SET NULL,
  vendor_name   TEXT NOT NULL,
  sender_name   TEXT NOT NULL,
  sender_email  TEXT NOT NULL,
  message       TEXT NOT NULL,
  read          BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Indexes ───────────────────────────────────────────────────────────────────
CREATE INDEX ON graduation_profiles (user_id);
CREATE INDEX ON graduation_profiles (slug);
CREATE INDEX ON photos (profile_id);
CREATE INDEX ON vendors (category);
CREATE INDEX ON vendors (city);
CREATE INDEX ON vendors (visible);
CREATE INDEX ON vendor_photos (vendor_id);
CREATE INDEX ON bookmarks (user_id);
CREATE INDEX ON inquiries (vendor_id);
CREATE INDEX ON inquiries (created_at DESC);

-- ── RLS ───────────────────────────────────────────────────────────────────────
ALTER TABLE graduation_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos               ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendors              ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendor_photos        ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks            ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries            ENABLE ROW LEVEL SECURITY;

-- graduation_profiles
CREATE POLICY "public profiles are viewable" ON graduation_profiles
  FOR SELECT USING (visibility = 'public');

CREATE POLICY "owner can view own profile" ON graduation_profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "owner can insert" ON graduation_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "owner can update" ON graduation_profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "owner can delete" ON graduation_profiles
  FOR DELETE USING (auth.uid() = user_id);

-- photos — readable if profile is public or owned by user
CREATE POLICY "public photo access" ON photos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM graduation_profiles p
      WHERE p.id = photos.profile_id AND (p.visibility = 'public' OR p.user_id = auth.uid())
    )
  );

CREATE POLICY "owner can manage photos" ON photos
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM graduation_profiles p
      WHERE p.id = photos.profile_id AND p.user_id = auth.uid()
    )
  );

-- vendors — public read of visible; service role can do all
CREATE POLICY "public vendor read" ON vendors
  FOR SELECT USING (visible = TRUE);

-- vendor_photos — public read
CREATE POLICY "public vendor photos read" ON vendor_photos
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM vendors v WHERE v.id = vendor_photos.vendor_id AND v.visible = TRUE)
  );

-- bookmarks — owner only
CREATE POLICY "owner bookmarks" ON bookmarks
  FOR ALL USING (auth.uid() = user_id);

-- inquiries — anyone can insert; only service role (admin) can select/delete
CREATE POLICY "public inquiry insert" ON inquiries
  FOR INSERT WITH CHECK (TRUE);
