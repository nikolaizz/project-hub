import prisma from "../src/lib/prisma.js";
import { buildDeliveryPhases } from "../src/lib/deliveryPhases.js";

async function main() {
  // Bersihkan data agar seed bisa dijalankan ulang; hapus tabel anak sebelum induknya
  // karena data anak memiliki relasi foreign key ke project dan data master.
  await prisma.document.deleteMany();
  await prisma.projectUpdate.deleteMany();
  await prisma.projectDeliveryPhaseHistory.deleteMany();
  await prisma.projectDeliveryPhase.deleteMany();
  await prisma.project.deleteMany();
  await prisma.projectManager.deleteMany();
  await prisma.businessPartner.deleteMany();
  await prisma.unit.deleteMany();
  await prisma.user.deleteMany();

  // Buat data master yang akan direferensikan oleh contoh project di bawah.
  const [budi, dewi] = await Promise.all([
    prisma.projectManager.create({ data: { id: "PM-001", nama: "Budi Santoso" } }),
    prisma.projectManager.create({ data: { id: "PM-002", nama: "Dewi Lestari" } }),
  ]);
  const [rizky, sari] = await Promise.all([
    prisma.businessPartner.create({ data: { id: "BP-001", nama: "Rizky Aditya" } }),
    prisma.businessPartner.create({ data: { id: "BP-002", nama: "Sari Wulandari" } }),
  ]);
  const [hcs, its] = await Promise.all([
    prisma.unit.create({ data: { nama: "HCS" } }),
    prisma.unit.create({ data: { nama: "ITS" } }),
  ]);

  // Buat contoh project beserta referensi PM, BP, dan unit dari data master di atas.
  const hcms = await prisma.project.create({
    data: {
      kategori: "FS",
      jenis: "NEW",
      kodeProject: "HCMS-001",
      nama: "Upgrade HCMS Core",
      deskripsi: "Upgrade aplikasi HCMS Core untuk meningkatkan performa dan keamanan sistem.",
      pmId: budi.id,
      bpId: rizky.id,
      unitId: hcs.id,
      ownerPic: "Budi Santoso",
      tanggalProject: new Date("2026-09-01"),
      targetGoLive: new Date("2026-12-20"),
      status: "DETAILING_REQUIREMENT_DESIGN",
      prioritas: "HIGH",
      deliveryPhases: {
        create: buildDeliveryPhases([
          { phase: "ARCHITECTURE_REVIEW_FORUM", tanggalRencana: new Date("2026-09-12"), tanggalRealisasi: new Date("2026-09-13") },
          { phase: "DETAILING_REQUIREMENT_DESIGN", tanggalRencana: new Date("2026-10-20"), catatan: "Menunggu finalisasi dokumen." },
        ]),
      },
    },
  });

  await prisma.project.create({
    data: {
      kategori: "CR_FORM",
      jenis: "NEW",
      kodeProject: null,
      nama: "Digital Learning Platform",
      deskripsi: "Pengembangan platform pembelajaran digital untuk seluruh karyawan.",
      pmId: dewi.id,
      bpId: sari.id,
      unitId: hcs.id,
      ownerPic: "Dewi Lestari",
      tanggalProject: new Date("2026-10-05"),
      targetGoLive: new Date("2027-03-31"),
      status: "ARCHITECTURE_REVIEW_FORUM",
      prioritas: "MEDIUM",
      deliveryPhases: {
        create: buildDeliveryPhases(),
      },
    },
  });

  await prisma.project.create({
    data: {
      kategori: "AIR_FORM",
      jenis: "ADDENDUM",
      kodeProject: "CLD-003",
      nama: "Cloud Migration",
      deskripsi: "Migrasi infrastruktur aplikasi ke cloud.",
      pmId: budi.id,
      bpId: rizky.id,
      unitId: its.id,
      ownerPic: "Rizky Aditya",
      tanggalProject: new Date("2026-07-15"),
      targetGoLive: new Date("2027-01-30"),
      status: "ARCHITECTURE_REVIEW_FORUM",
      prioritas: "LOW",
      deliveryPhases: { create: buildDeliveryPhases() },
    },
  });

  await prisma.project.create({
    data: {
      kategori: "IC_FORM",
      jenis: "NEW",
      kodeProject: "PER-004",
      nama: "Performance Management",
      deskripsi: "Sistem manajemen kinerja karyawan.",
      pmId: dewi.id,
      bpId: sari.id,
      unitId: hcs.id,
      ownerPic: "Sari Wulandari",
      tanggalProject: new Date("2026-08-10"),
      targetGoLive: new Date("2027-02-15"),
      status: "ARCHITECTURE_REVIEW_FORUM",
      prioritas: "MEDIUM",
      deliveryPhases: { create: buildDeliveryPhases() },
    },
  });

  // Tambahkan dua catatan riwayat untuk menunjukkan perkembangan project pertama.
  await prisma.projectUpdate.createMany({
    data: [
      {
        projectId: hcms.id,
        tanggal: new Date("2026-10-12"),
        tanggalInput: new Date("2026-10-13T10:30:00+07:00"),
        status: "DETAILING_REQUIREMENT_DESIGN",
        aktivitas: "Analisa data tenaga kerja",
        kendala: null,
        nextAction: "Lanjut analisa",
        
      },
      {
        projectId: hcms.id,
        tanggal: new Date("2026-10-13"),
        tanggalInput: new Date("2026-10-14T11:00:00+07:00"),
        status: "DETAILING_REQUIREMENT_DESIGN",
        aktivitas: "Refine benefit assumption",
        kendala: "Menunggu masukan dari tim Finance",
        nextAction: "Review dengan Finance",
      },
    ],
  });

  console.log("Seed selesai");
}

// Jalankan seed; jika gagal, tampilkan error dan akhiri proses dengan status gagal.
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
