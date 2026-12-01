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
  return [{ status: phase }];
}
