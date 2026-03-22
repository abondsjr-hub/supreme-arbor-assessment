-- Run this in your Supabase SQL editor
-- Project: https://pzweeoceqjtkmirnwved.supabase.co

-- ── Tables ────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS assessments (
  id UUID PRIMARY KEY,
  "jobId" TEXT,
  "clientName" TEXT NOT NULL,
  address TEXT NOT NULL,
  "assessmentDate" DATE NOT NULL,
  "analystName" TEXT NOT NULL,

  "clientRequestedServices" TEXT[],
  "clientRequestedNotes" TEXT,

  "treeCount" INT,
  "treeData" JSONB,
  "treeNotesGeneral" TEXT,

  "siteAccessData" JSONB,
  "cleanupData" JSONB,
  "stumpData" JSONB,
  "utilitiesData" JSONB,

  "escalationRequired" BOOLEAN DEFAULT false,
  "escalationExplanation" TEXT,

  "riskFlagsData" JSONB,
  "analystNotes" TEXT,

  "clientSignatureUrl" TEXT,
  "clientName_sig" TEXT,
  "clientSignatureDate" DATE,
  "analystSignatureUrl" TEXT,
  "analystName_sig" TEXT,
  "analystSignatureDate" DATE,

  "pdfUrl" TEXT,
  "docxUrl" TEXT,

  "createdAt" TIMESTAMP DEFAULT NOW(),
  "updatedAt" TIMESTAMP DEFAULT NOW(),
  "photoCount" INT,
  "createdBy" TEXT,
  status TEXT DEFAULT 'draft'
);

CREATE TABLE IF NOT EXISTS photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "assessmentId" UUID REFERENCES assessments(id) ON DELETE CASCADE,
  "photoType" TEXT NOT NULL,
  "treeReference" INT,
  "supabaseStorageUrl" TEXT NOT NULL,
  annotation TEXT,
  "uploadedAt" TIMESTAMP DEFAULT NOW(),
  "fileName" TEXT
);

-- ── Storage Buckets (create these in Supabase Dashboard > Storage) ────────────
-- Bucket name: supreme-arbor-photos  (public: true)
-- Bucket name: supreme-arbor-documents  (public: true)

-- ── RLS Policies (optional - enable if using auth) ────────────────────────────
-- ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Users see own assessments" ON assessments
--   FOR ALL USING (auth.uid()::text = "createdBy");
