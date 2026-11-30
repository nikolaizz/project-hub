import { DELIVERY_PHASES } from "../constants/enums.js";

export function buildDeliveryPhases(input = []) {
  return DELIVERY_PHASES.map((phase) => {
    const value = input.find((item) => item.phase === phase) || {};
    return {
      phase,
      tanggalRencana: value.tanggalRencana ? new Date(value.tanggalRencana) : null,
      tanggalRealisasi: value.tanggalRealisasi ? new Date(value.tanggalRealisasi) : null,
      catatan: value.catatan || null,
    };
  });
}

export function currentPhaseFilter(phase) {
  if (phase === "SELESAI") {
    return DELIVERY_PHASES.map((value) => ({ deliveryPhases: { some: { phase: value, tanggalRealisasi: { not: null } } } }));
  }
  const index = DELIVERY_PHASES.indexOf(phase);
  return [
    ...DELIVERY_PHASES.slice(0, index).map((value) => ({ deliveryPhases: { some: { phase: value, tanggalRealisasi: { not: null } } } })),
    { deliveryPhases: { none: { phase, tanggalRealisasi: { not: null } } } },
  ];
}

export function getCurrentPhase(phases = []) {
  const completed = new Set(phases.filter((item) => item.tanggalRealisasi).map((item) => item.phase));
  return DELIVERY_PHASES.find((phase) => !completed.has(phase)) ?? "SELESAI";
}
