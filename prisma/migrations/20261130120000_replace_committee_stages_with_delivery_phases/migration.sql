-- Tahapan komite dan riwayat lamanya dihapus atas permintaan; setiap project mulai dari fase SDLC kosong.
DROP TABLE "ProjectStageHistory";
DROP TABLE "ProjectStage";
DROP TYPE "StatusTahapan";
DROP TYPE "TahapKomite";

CREATE TYPE "DeliveryPhase" AS ENUM (
    'ARCHITECTURE_REVIEW_FORUM',
    'DETAILING_REQUIREMENT_DESIGN',
    'DEVELOPMENT',
    'TESTING_CONTROL_BOARD',
    'TESTING',
    'SECURITY_TEST',
    'INFRASTRUCTURE_PREPARATION',
    'DEPLOYMENT_PREPARATION',
    'RELEASE_CONTROL_BOARD',
    'DEPLOYMENT',
    'PRODUCTION_TRIAL_RUN',
    'LIVE_IMPLEMENTATION'
);

CREATE TABLE "ProjectDeliveryPhase" (
    "id" SERIAL NOT NULL,
    "projectId" INTEGER NOT NULL,
    "phase" "DeliveryPhase" NOT NULL,
    "tanggalRencana" DATE,
    "tanggalRealisasi" DATE,
    "catatan" TEXT,
    CONSTRAINT "ProjectDeliveryPhase_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "ProjectDeliveryPhase_projectId_phase_key" ON "ProjectDeliveryPhase"("projectId", "phase");

ALTER TABLE "ProjectDeliveryPhase" ADD CONSTRAINT "ProjectDeliveryPhase_projectId_fkey"
FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "ProjectDeliveryPhaseHistory" (
    "id" SERIAL NOT NULL,
    "projectId" INTEGER NOT NULL,
    "phase" "DeliveryPhase" NOT NULL,
    "tanggalRencana" DATE,
    "tanggalRealisasi" DATE,
    "catatan" TEXT,
    "changedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modifiedById" TEXT,
    CONSTRAINT "ProjectDeliveryPhaseHistory_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "ProjectDeliveryPhaseHistory_projectId_changedAt_idx" ON "ProjectDeliveryPhaseHistory"("projectId", "changedAt");

ALTER TABLE "ProjectDeliveryPhaseHistory" ADD CONSTRAINT "ProjectDeliveryPhaseHistory_projectId_fkey"
FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ProjectDeliveryPhaseHistory" ADD CONSTRAINT "ProjectDeliveryPhaseHistory_modifiedById_fkey"
FOREIGN KEY ("modifiedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

INSERT INTO "ProjectDeliveryPhase" ("projectId", "phase")
SELECT project."id", phase_list."phase"
FROM "Project" AS project
CROSS JOIN unnest(enum_range(NULL::"DeliveryPhase")) AS phase_list("phase");
