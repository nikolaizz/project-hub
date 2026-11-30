// Nilai yang diperbolehkan untuk kategori project, jenis project, dan statusnya.
// Nilai-nilai ini dipakai ulang oleh validasi request dan endpoint data master.
export const KATEGORI = ["FS", "CR_FORM", "AIR_FORM", "IC_FORM", "SC_FORM"];
export const JENIS = ["NEW", "ADDENDUM"];
export const DELIVERY_PHASES = [
  "ARCHITECTURE_REVIEW_FORUM",
  "DETAILING_REQUIREMENT_DESIGN",
  "DEVELOPMENT",
  "TESTING_CONTROL_BOARD",
  "TESTING",
  "SECURITY_TEST",
  "INFRASTRUCTURE_PREPARATION",
  "DEPLOYMENT_PREPARATION",
  "RELEASE_CONTROL_BOARD",
  "DEPLOYMENT",
  "PRODUCTION_TRIAL_RUN",
  "LIVE_IMPLEMENTATION",
];
export const STATUS = [...DELIVERY_PHASES, "SELESAI"];
export const DELIVERY_PHASE_LABEL = {
  ARCHITECTURE_REVIEW_FORUM: "Architecture Review Forum (ARF)",
  DETAILING_REQUIREMENT_DESIGN: "Detailing Requirement & Design",
  DEVELOPMENT: "Development",
  TESTING_CONTROL_BOARD: "Testing Control Board (TCB)",
  TESTING: "Testing",
  SECURITY_TEST: "Security Test",
  INFRASTRUCTURE_PREPARATION: "Infrastructure Preparation",
  DEPLOYMENT_PREPARATION: "Deployment Preparation",
  RELEASE_CONTROL_BOARD: "Release Control Board (RCB)",
  DEPLOYMENT: "Deployment",
  PRODUCTION_TRIAL_RUN: "Production Trial Run (PTR)",
  LIVE_IMPLEMENTATION: "Live Implementation",
};
export const PRIORITAS = ["LOW", "MEDIUM", "HIGH"];
export const UNIT_KERJA_DEVELOPER = ["ADV", "RDL", "WDL", "DMA"];
