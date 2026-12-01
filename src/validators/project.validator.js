import { z } from "zod";
import { KATEGORI, JENIS, STATUS, DELIVERY_PHASES, PRIORITAS, UNIT_KERJA_DEVELOPER } from "../constants/enums.js";

const id = (label) =>
  z.coerce
    .number(`${label} wajib dipilih`)
    .int()
    .positive(`${label} wajib dipilih`);

const stringId = (label) =>
  z.string().trim().min(1, `${label} wajib dipilih`);
const unitKerjaDeveloper = z.array(z.enum(UNIT_KERJA_DEVELOPER))
  .min(1, "Pilih minimal satu Unit Kerja/Developer")
  .refine((items) => new Set(items).size === items.length, "Unit Kerja/Developer tidak boleh duplikat");

// Field yang dipakai bersama oleh create dan update
const projectFields = {
  kategori: z.enum(KATEGORI, `Kategori harus salah satu dari: ${KATEGORI.join(", ")}`),
  jenis: z.enum(JENIS, `Jenis project harus salah satu dari: ${JENIS.join(", ")}`),
  kodeProject: z.string().trim().nullish(), // "" / null / kosong dinormalisasi di controller
  nama: z.string().trim().min(1, "Nama project wajib diisi"),
  deskripsi: z.string().trim().min(1, "Deskripsi project wajib diisi"),
  pmId: stringId("PM"),
  bpId: stringId("BP"),
  unitId: id("Unit pengusul"),
  unitKerjaDeveloper,
  ownerPic: z.string().trim().min(1, "Owner / PIC wajib diisi"),
  tanggalProject: z.iso.date("Tanggal project harus berformat YYYY-MM-DD"),
  targetGoLive: z.iso.date("Target go live harus berformat YYYY-MM-DD").nullish(),
  status: z.enum(STATUS, "Status tidak valid"),
  prioritas: z.enum(PRIORITAS, `Prioritas harus salah satu dari: ${PRIORITAS.join(", ")}`),
};

const deliveryPhaseSchema = z.object({
  phase: z.enum(DELIVERY_PHASES, `Delivery Phase harus salah satu dari: ${DELIVERY_PHASES.join(", ")}`),
  tanggalRencana: z.iso.date("Tanggal rencana harus berformat YYYY-MM-DD").nullish(),
  tanggalRealisasi: z.iso.date("Tanggal realisasi harus berformat YYYY-MM-DD").nullish(),
  catatan: z.string().trim().max(500, "Catatan maksimal 500 karakter").nullish(),
});

const deliveryPhasesSchema = z
  .array(deliveryPhaseSchema)
  .max(DELIVERY_PHASES.length, `Maksimal ${DELIVERY_PHASES.length} Delivery Phase`)
  .refine((list) => new Set(list.map((item) => item.phase)).size === list.length, {
    message: "Delivery Phase tidak boleh duplikat",
  });

// Status project dipilih manual dan menjadi penanda Delivery Phase aktif.
export const createProjectSchema = z
  .object({
    ...projectFields,
    prioritas: z.enum(PRIORITAS, `Prioritas harus salah satu dari: ${PRIORITAS.join(", ")}`).default("MEDIUM"),
    status: z.enum(STATUS, "Status tidak valid").default("ARCHITECTURE_REVIEW_FORUM"),
    deliveryPhases: deliveryPhasesSchema.optional(),
  })
  // ASUMSI SEMENTARA: Addendum wajib punya kode. Hapus kalau tidak wajib.
  .refine((d) => d.jenis !== "ADDENDUM" || d.kodeProject, {
    message: "Kode project wajib diisi untuk jenis Addendum",
    path: ["kodeProject"],
  });

// PUT: semua field opsional.
export const updateProjectSchema = z.object(projectFields).partial();
  
// PUT /projects/:id/delivery-phases: kirim hanya fase yang berubah
export const updateDeliveryPhasesSchema = z.object({
  deliveryPhases: deliveryPhasesSchema.min(1, "Kirim minimal satu Delivery Phase"),
});
