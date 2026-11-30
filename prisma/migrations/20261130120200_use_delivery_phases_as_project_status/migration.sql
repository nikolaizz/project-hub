-- Status project follows the first Delivery Phase without a realization date.
ALTER TABLE "Project" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "ProjectUpdate" ALTER COLUMN "status" TYPE TEXT USING "status"::text;
DROP TYPE IF EXISTS "ProjectStatus_new";

CREATE TYPE "ProjectStatus_new" AS ENUM (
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
    'LIVE_IMPLEMENTATION',
    'SELESAI'
);

ALTER TABLE "Project" ALTER COLUMN "status" TYPE "ProjectStatus_new"
USING CASE WHEN "status"::text = 'SELESAI' THEN 'SELESAI' ELSE 'ARCHITECTURE_REVIEW_FORUM' END::"ProjectStatus_new";

UPDATE "Project" AS project
SET "status" = COALESCE(
    (
        SELECT phase."phase"::text
        FROM "ProjectDeliveryPhase" AS phase
        WHERE phase."projectId" = project."id"
          AND phase."tanggalRealisasi" IS NULL
        ORDER BY phase."phase"
        LIMIT 1
    ),
    'SELESAI'
)::"ProjectStatus_new";
DROP TYPE "ProjectStatus";
ALTER TYPE "ProjectStatus_new" RENAME TO "ProjectStatus";
ALTER TABLE "Project" ALTER COLUMN "status" SET DEFAULT 'ARCHITECTURE_REVIEW_FORUM';
