import { DELIVERY_PHASES } from "../src/constants/enums.js";

export const demoActors = {
  "Budi Santoso": { role: "PROJECT_MANAGER", email: "demo-budi-santoso@example.invalid" },
  "Dewi Lestari": { role: "PROJECT_MANAGER", email: "demo-dewi-lestari@example.invalid" },
  "Nikola Izzan": { role: "PROJECT_MANAGER", email: "demo-nikola-izzan@example.invalid" },
  "Rizky Aditya": { role: "BUSINESS_PARTNER", email: "demo-rizky-aditya@example.invalid" },
  "Sari Wulandari": { role: "BUSINESS_PARTNER", email: "demo-sari-wulandari@example.invalid" },
};

const upd = (date, time, status, aktivitas, kendala, nextAction, updatedBy) => ({ date, time, status, aktivitas, kendala, nextAction, updatedBy });
const demoDeliveryPhases = (completedCount, anchor = "2026-10-20") => DELIVERY_PHASES.map((phase, index) => {
  const planned = new Date(`${anchor}T00:00:00Z`); planned.setUTCDate(planned.getUTCDate() + index * 7);
  const realized = new Date(planned); realized.setUTCDate(realized.getUTCDate() + 3);
  return { phase, tanggalRencana: planned.toISOString().slice(0, 10), tanggalRealisasi: index < completedCount ? realized.toISOString().slice(0, 10) : null, catatan: null };
});

export const demoProjects = [
  {
    kategori: "AIR_FORM", jenis: "ADDENDUM", kodeProject: "CLD-003", nama: "Cloud Migration",
    deskripsi: "Migrasi infrastruktur aplikasi ke cloud.", pm: "Budi Santoso", bp: "Rizky Aditya", unit: "HCE", unitKerjaDeveloper: ["DMA"],
    ownerPic: "Rizky Aditya", tanggalProject: "2026-07-15", targetGoLive: "2027-01-30", status: "DEVELOPMENT", prioritas: "LOW", createdAt: "2026-10-22T02:23:03+07:00",
    deliveryPhases: demoDeliveryPhases(2),
    deliveryPhaseHistory: [],
    updates: [
      upd("2026-11-04", "08:47", "DEVELOPMENT", "Tim meninjau arsitektur aplikasi dan menginventarisasi layanan yang akan dipindahkan ke cloud.", null, "Finalisasi daftar layanan bersama tim infrastruktur.", "Budi Santoso"),
      upd("2026-11-05", "13:12", "DEVELOPMENT", "Daftar dependensi aplikasi dan kebutuhan kapasitas awal telah dipetakan.", "Kapasitas untuk salah satu layanan masih perlu dikonfirmasi.", "Minta konfirmasi kapasitas kepada pemilik layanan.", "Rizky Aditya"),
      upd("2026-11-06", "10:36", "DEVELOPMENT", "Rancangan landing zone dan pembagian lingkungan pengembangan mulai disusun.", null, "Tinjau rancangan akses dan jaringan dengan tim keamanan.", "Budi Santoso"),
      upd("2026-11-09", "15:28", "DEVELOPMENT", "Konfigurasi lingkungan uji disiapkan untuk memvalidasi konektivitas layanan.", "Persetujuan aturan jaringan masih menunggu tim infrastruktur.", "Tindak lanjuti persetujuan aturan jaringan.", "Budi Santoso"),
      upd("2026-11-26", "10:14", "DEVELOPMENT", "Review rencana migrasi menyepakati urutan pemindahan layanan dan pemeriksaan kesiapan lingkungan uji.", "Jadwal konfirmasi pemilik satu layanan masih diperlukan sebelum simulasi.", "Konfirmasi jadwal simulasi dan validasi rencana pemulihan bersama pemilik aplikasi.", "Rizky Aditya"),
    ],
  },
  {
    kategori: "IC_FORM", jenis: "NEW", kodeProject: "PER-004", nama: "Performance Management v3",
    deskripsi: "Sistem manajemen kinerja karyawan.", pm: "Dewi Lestari", bp: "Sari Wulandari", unit: "HCS", unitKerjaDeveloper: ["ADV"],
    ownerPic: "Sari Wulandari", tanggalProject: "2026-08-10", targetGoLive: "2027-02-15", status: "TESTING_CONTROL_BOARD", prioritas: "HIGH", createdAt: "2026-10-22T02:23:03+07:00",
    deliveryPhases: demoDeliveryPhases(3),
    deliveryPhaseHistory: [],
    updates: [
      upd("2026-11-04", "10:21", "DEVELOPMENT", "Tim meninjau asumsi manfaat dan metrik yang digunakan dalam Performance Management v3.", "Validasi beberapa asumsi manfaat masih diperlukan.", "Susun daftar asumsi yang perlu dikonfirmasi.", "Dewi Lestari"),
      upd("2026-11-05", "14:08", "DEVELOPMENT", "Daftar indikator kinerja dan sumber data untuk tiap indikator mulai dipetakan.", "Masukan Finance untuk perhitungan manfaat belum diterima.", "Minta review asumsi manfaat dari tim Finance.", "Sari Wulandari"),
      upd("2026-11-06", "09:53", "TESTING_CONTROL_BOARD", "Rancangan indikator diperbarui berdasarkan hasil pembahasan internal.", "Perhitungan manfaat belum dapat difinalisasi sebelum mendapat masukan Finance.", "Tindak lanjuti review Finance dan catat keputusan.", "Sari Wulandari"),
      upd("2026-11-09", "13:42", "TESTING_CONTROL_BOARD", "Tim menyiapkan rincian perubahan yang diperlukan setelah validasi asumsi.", "Menunggu konfirmasi Finance terkait dasar perhitungan manfaat.", "Jadwalkan sesi singkat dengan Finance.", "Dewi Lestari"),
      upd("2026-11-26", "14:22", "TESTING_CONTROL_BOARD", "Daftar indikator dan bahan review Testing Control Board telah dirapikan sambil menunggu validasi asumsi manfaat.", "Konfirmasi Finance atas dasar perhitungan manfaat belum diterima.", "Tindak lanjuti konfirmasi Finance dan jadwalkan review setelah asumsi disepakati.", "Sari Wulandari"),
    ],
  },
  {
    kategori: "FS", jenis: "NEW", kodeProject: "AIR-123", nama: "LLM Development",
    deskripsi: "pengembangan ai LLM", pm: "Dewi Lestari", bp: "Sari Wulandari", unit: "HCS", unitKerjaDeveloper: ["ADV", "RDL", "DMA"],
    ownerPic: "nikola", tanggalProject: "2026-10-23", targetGoLive: "2026-12-26", status: "SELESAI", prioritas: "HIGH", createdAt: "2026-10-23T01:40:32+07:00",
    deliveryPhases: demoDeliveryPhases(12),
    deliveryPhaseHistory: [],
    updates: [
      upd("2026-11-04", "13:27", "DEVELOPMENT", "Tim menyelesaikan pemeriksaan akhir pada alur pemrosesan dan keluaran model.", null, "Tutup temuan pemeriksaan yang tersisa.", "Dewi Lestari"),
      upd("2026-11-05", "09:18", "DEVELOPMENT", "Validasi hasil dan pemeriksaan konsistensi keluaran telah diselesaikan.", null, "Lakukan pemeriksaan akhir bersama pemilik proses.", "Sari Wulandari"),
      upd("2026-11-06", "15:03", "DEVELOPMENT", "Dokumentasi penggunaan dan catatan pengujian akhir dirapikan.", null, "Minta persetujuan akhir pemilik proses.", "Dewi Lestari"),
      upd("2026-11-09", "11:47", "SELESAI", "Pemilik proses menyetujui hasil akhir dan seluruh kriteria penerimaan terpenuhi.", null, "Arsipkan dokumentasi dan catatan serah terima.", "Sari Wulandari"),
      upd("2026-11-26", "09:38", "SELESAI", "Dokumentasi dan serah terima tetap lengkap; pemilik proses mengonfirmasi tidak ada temuan baru pada pemantauan awal.", null, "Lanjutkan pemantauan operasional dan catat bila muncul tindak lanjut.", "Dewi Lestari"),
    ],
  },
  {
    kategori: "FS", jenis: "NEW", kodeProject: null, nama: "Project Hub v2",
    deskripsi: "project tracking tools web", pm: "Budi Santoso", bp: "Sari Wulandari", unit: "HCE", unitKerjaDeveloper: ["RDL", "WDL"],
    ownerPic: "Nikola", tanggalProject: "2026-10-23", targetGoLive: "2026-12-01", status: "DEVELOPMENT", prioritas: "MEDIUM", createdAt: "2026-10-23T02:18:49+07:00",
    deliveryPhases: demoDeliveryPhases(2),
    deliveryPhaseHistory: [],
    updates: [
      upd("2026-11-04", "09:36", "DEVELOPMENT", "Tim merapikan alur daftar project dan menyelaraskan tampilan detail dengan kebutuhan pengguna.", null, "Tinjau konsistensi navigasi pada halaman utama.", "Budi Santoso"),
      upd("2026-11-05", "15:41", "DEVELOPMENT", "Perbaikan validasi form project dan penyimpanan riwayat update telah diselesaikan.", null, "Lanjutkan pemeriksaan alur edit project.", "Sari Wulandari"),
      upd("2026-11-06", "11:22", "DEVELOPMENT", "Alur autentikasi dan pembatasan akses diuji pada skenario pengguna utama.", "Beberapa skenario akses perlu dikonfirmasi kembali.", "Ulangi pemeriksaan peran dan hak akses.", "Budi Santoso"),
      upd("2026-11-09", "08:54", "DEVELOPMENT", "Perbaikan hasil pemeriksaan akses diterapkan dan pengujian regresi dimulai.", null, "Selesaikan pemeriksaan regresi sebelum review.", "Sari Wulandari"),
      upd("2026-11-26", "13:16", "DEVELOPMENT", "Alur utama daftar, detail, dan pembaruan project telah ditinjau; catatan integrasi dashboard dirapikan untuk review.", "Umpan balik akhir dari pengguna frontend masih dibutuhkan.", "Review alur dengan tim frontend dan sepakati daftar perbaikan sebelum demo.", "Budi Santoso"),
    ],
  },
  {
    kategori: "FS", jenis: "NEW", kodeProject: "SYN-007", nama: "Dashboard Pemantauan Risiko Operasional",
    deskripsi: "Dashboard untuk memantau indikator risiko operasional dan tindak lanjut unit terkait.", pm: "Nikola Izzan", bp: "Sari Wulandari", unit: "HCS", unitKerjaDeveloper: ["ADV", "RDL"],
    ownerPic: "Nikola Izzan", tanggalProject: "2026-08-01", targetGoLive: "2027-02-28", status: "TESTING", prioritas: "HIGH", createdAt: "2026-11-09T03:04:05+07:00",
    deliveryPhases: demoDeliveryPhases(4),
    deliveryPhaseHistory: [],
    updates: [
      upd("2026-11-04", "14:52", "DEVELOPMENT", "Tim memetakan indikator risiko operasional dan sumber data dari unit terkait.", null, "Konfirmasi pemilik dan frekuensi pembaruan tiap indikator.", "Nikola Izzan"),
      upd("2026-11-05", "10:07", "DEVELOPMENT", "Rancangan ringkasan indikator dan tampilan tindak lanjut mulai disusun.", "Definisi ambang batas untuk beberapa indikator belum disepakati.", "Minta masukan pemilik risiko atas ambang batas.", "Sari Wulandari"),
      upd("2026-11-06", "12:31", "DEVELOPMENT", "Prototipe dashboard awal ditinjau bersama perwakilan unit pengguna.", "Masukan terkait klasifikasi tingkat risiko masih dikumpulkan.", "Rangkum masukan unit dan perbarui rancangan.", "Sari Wulandari"),
      upd("2026-11-09", "09:44", "DEVELOPMENT", "Rancangan diperbarui dengan kategori risiko dan informasi tindak lanjut.", "Validasi nilai ambang batas masih menunggu pemilik risiko.", "Konfirmasi ambang batas sebelum review Testing Control Board.", "Nikola Izzan"),
      upd("2026-11-26", "11:42", "DEVELOPMENT", "Prototipe dashboard dan daftar indikator telah diperbarui berdasarkan catatan review Testing Control Board.", "Ambang batas untuk dua indikator masih menunggu persetujuan pemilik risiko.", "Konfirmasi ambang batas yang tersisa dan masukkan keputusan ke rancangan berikutnya.", "Sari Wulandari"),
    ],
  },
  {
    kategori: "CR_FORM", jenis: "NEW", kodeProject: "SYN-008", nama: "Automasi Rekonsiliasi Treasury",
    deskripsi: "Otomasi pencocokan transaksi treasury untuk mempercepat proses rekonsiliasi harian.", pm: "Budi Santoso", bp: "Rizky Aditya", unit: "STA", unitKerjaDeveloper: ["RDL", "DMA"],
    ownerPic: "Alya Ramadhani", tanggalProject: "2026-08-20", targetGoLive: "2027-01-31", status: "SECURITY_TEST", prioritas: "MEDIUM", createdAt: "2026-11-09T03:04:05+07:00",
    deliveryPhases: demoDeliveryPhases(5),
    deliveryPhaseHistory: [],
    updates: [
      upd("2026-11-04", "11:16", "DEVELOPMENT", "Tim mendokumentasikan format transaksi dan aturan rekonsiliasi yang berjalan saat ini.", null, "Konfirmasi variasi format dengan unit Treasury.", "Rizky Aditya"),
      upd("2026-11-05", "08:43", "DEVELOPMENT", "Aturan pencocokan awal disusun untuk transaksi dengan referensi yang tersedia.", "Sampel transaksi untuk pengujian belum diterima.", "Minta sampel data uji dari unit Treasury.", "Budi Santoso"),
      upd("2026-11-06", "14:29", "TESTING_CONTROL_BOARD", "Daftar kasus pencocokan dan pengecualian telah disiapkan untuk pengujian.", "Pengujian belum dapat dimulai tanpa sampel transaksi.", "Tindak lanjuti pengiriman data uji.", "Rizky Aditya"),
      upd("2026-11-09", "10:54", "TESTING_CONTROL_BOARD", "Tim meninjau kembali kebutuhan data minimum untuk memulai validasi.", "Menunggu sampel transaksi dan konfirmasi format dari Treasury.", "Sepakati jadwal validasi setelah data diterima.", "Budi Santoso"),
      upd("2026-11-26", "15:03", "TESTING_CONTROL_BOARD", "Skenario uji dan aturan pencocokan sudah siap; tim meninjau ulang kebutuhan sampel agar validasi dapat dimulai segera.", "Sampel transaksi Treasury belum diterima.", "Minta kepastian waktu pengiriman sampel dari pemilik Treasury.", "Rizky Aditya"),
    ],
  },
  {
    kategori: "AIR_FORM", jenis: "NEW", kodeProject: "SYN-009", nama: "Portal Manajemen Risiko Vendor",
    deskripsi: "Portal untuk mengelola penilaian risiko, dokumen, dan tindak lanjut vendor.", pm: "Dewi Lestari", bp: "Sari Wulandari", unit: "AML", unitKerjaDeveloper: ["WDL", "DMA"],
    ownerPic: "Dito Pratama", tanggalProject: "2026-09-05", targetGoLive: "2027-05-15", status: "INFRASTRUCTURE_PREPARATION", prioritas: "HIGH", createdAt: "2026-11-09T03:04:05+07:00",
    deliveryPhases: demoDeliveryPhases(6),
    deliveryPhaseHistory: [],
    updates: [
      upd("2026-11-04", "15:24", "DEVELOPMENT", "Tim menyusun kebutuhan integrasi portal dan daftar akses yang diperlukan untuk uji vendor.", null, "Kirim permintaan akses ke koordinator vendor.", "Sari Wulandari"),
      upd("2026-11-05", "12:52", "SECURITY_TEST", "Pekerjaan integrasi dijeda karena akses ke lingkungan uji vendor belum tersedia.", "Akses lingkungan uji belum diberikan.", "Eskalasi permintaan akses melalui koordinator vendor.", "Dewi Lestari"),
      upd("2026-11-06", "08:59", "SECURITY_TEST", "Tim menyiapkan skenario uji agar dapat dijalankan setelah akses tersedia.", "Ketergantungan pada akses vendor masih belum terselesaikan.", "Minta kepastian jadwal aktivasi akses.", "Sari Wulandari"),
      upd("2026-11-09", "14:17", "SECURITY_TEST", "Dokumen integrasi dan daftar pemeriksaan teknis dirapikan selama menunggu akses.", "Lingkungan uji vendor belum dapat digunakan.", "Tinjau ulang jadwal uji bersama koordinator vendor.", "Dewi Lestari"),
      upd("2026-11-26", "10:56", "SECURITY_TEST", "Skenario uji konektivitas dan daftar pemeriksaan akses telah disiapkan untuk digunakan setelah lingkungan vendor tersedia.", "Akses lingkungan uji vendor belum diberikan.", "Minta kepastian aktivasi akses melalui koordinator vendor sebelum menjadwalkan ulang pengujian.", "Sari Wulandari"),
    ],
  },
  {
    kategori: "IC_FORM", jenis: "NEW", kodeProject: "SYN-010", nama: "Modernisasi Pelaporan Kepatuhan",
    deskripsi: "Pembaruan alur dan format pelaporan kepatuhan agar proses konsolidasi lebih efisien.", pm: "Nikola Izzan", bp: "Rizky Aditya", unit: "HCE", unitKerjaDeveloper: ["ADV", "WDL"],
    ownerPic: "Maya Putri", tanggalProject: "2026-11-01", targetGoLive: "2027-03-31", status: "ARCHITECTURE_REVIEW_FORUM", prioritas: "LOW", createdAt: "2026-11-09T03:04:05+07:00",
    deliveryPhases: demoDeliveryPhases(0),
    deliveryPhaseHistory: [],
    updates: [
      upd("2026-11-04", "09:11", "ARCHITECTURE_REVIEW_FORUM", "Tim mengumpulkan kebutuhan awal dari unit kepatuhan terkait proses pelaporan saat ini.", null, "Minta contoh format laporan yang digunakan tiap unit.", "Nikola Izzan"),
      upd("2026-11-05", "13:34", "ARCHITECTURE_REVIEW_FORUM", "Pemilik data dan pihak yang terlibat dalam konsolidasi laporan mulai diidentifikasi.", null, "Lengkapi daftar unit dan sumber data.", "Rizky Aditya"),
      upd("2026-11-06", "11:58", "ARCHITECTURE_REVIEW_FORUM", "Perbedaan jadwal dan format pelaporan antarunit mulai dicatat.", "Contoh laporan dari beberapa unit masih belum tersedia.", "Tindak lanjuti pengumpulan contoh laporan.", "Nikola Izzan"),
      upd("2026-11-09", "15:49", "ARCHITECTURE_REVIEW_FORUM", "Ruang lingkup awal dan pertanyaan untuk sesi kebutuhan telah disusun.", null, "Validasi ruang lingkup dengan pemilik proses kepatuhan.", "Rizky Aditya"),
      upd("2026-11-26", "08:51", "ARCHITECTURE_REVIEW_FORUM", "Kebutuhan awal dan contoh format dari unit yang sudah diterima mulai dikelompokkan untuk menyusun ruang lingkup.", "Contoh laporan dari dua unit masih belum tersedia.", "Tindak lanjuti contoh yang belum diterima dan jadwalkan konfirmasi ruang lingkup dengan pemilik proses.", "Nikola Izzan"),
    ],
  },
];
