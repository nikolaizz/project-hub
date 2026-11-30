# Dokumentasi Arsitektur Project Hub

Dokumen ini disusun dari isi repository yang diperiksa saat ini. `.env` hanya diperiksa nama variabelnya; nilainya tidak dimasukkan ke dokumentasi. Folder dependency, Git, upload runtime, dan hasil build dikecualikan. File gambar dan spreadsheet dicatat sebagai aset referensi tanpa dibaca sebagai kode.

## 1. Ringkasan Proyek

Project Hub adalah aplikasi web internal untuk mengelola portofolio project: data utama, tahapan komite, dokumen, riwayat update harian, dan pemantauan dashboard. Backend menyediakan REST API dengan Express, menyimpan data PostgreSQL melalui Prisma, serta memiliki AI Summary dan chatbot baca-saja yang memakai API model eksternal dari server.

Backend menggunakan JavaScript ESM di Node.js, Express 5, Prisma 7 dengan adapter PostgreSQL, Zod 4 untuk validasi, Multer untuk upload, JWT dan bcryptjs untuk autentikasi, serta `tsx` untuk menjalankan file JavaScript yang mengimpor Prisma Client hasil generate TypeScript. `public/index.html` adalah halaman frontend uji vanilla HTML/CSS/JavaScript yang disajikan oleh Express; frontend teman yang menggunakan React/Vite terpisah.

Cara menjalankan yang terlihat di `package.json`:

1. Pasang dependency dengan `npm install`.
2. Isi konfigurasi lokal di `.env` (nama variabel dijelaskan di bagian 6).
3. Terapkan migrasi dengan `npm run db:migrate`; setelah perubahan schema, generate client dengan `npm run db:generate`.
4. Jalankan backend dengan `npm run dev` (watch mode) atau `npm start`; default port `3000`.

Perintah seed mengubah data database. `npm run db:seed` mengosongkan tabel lalu mengisi contoh awal; `npm run db:seed:demo` menyegarkan fixture demo dengan perilaku yang lebih terbatas. Jangan menganggap kedua perintah itu hanya pemeriksaan.

## 2. Struktur Folder

```text
project-web/
├── .env                                  # Konfigurasi lokal/rahasia, tidak untuk dibagikan
├── .gitignore                            # Aturan file yang diabaikan Git
├── package.json                          # Dependency dan script npm
├── package-lock.json                     # Versi dependency terpasang yang terkunci
├── prisma.config.ts                      # Lokasi schema, migrasi, seed, dan DATABASE_URL
├── tsconfig.json                         # Pengaturan TypeScript untuk editor/Prisma
├── PROJECT_MEMORY.md                     # Catatan historis pengerjaan; sebagian isinya usang
├── DOKUMENTASI.md                        # Dokumentasi arsitektur ini
├── docs/
│   ├── API.md                             # Kontrak API, contoh request, enum, batasan
│   └── openapi.yaml                       # Kontrak OpenAPI 3.0.3
├── generated/prisma/                     # Prisma Client hasil generate dari schema
│   ├── browser.ts, client.ts              # Entry point tipe/client Prisma
│   ├── commonInputTypes.ts, enums.ts       # Tipe input bersama dan enum
│   ├── models.ts                           # Ekspor model
│   ├── internal/                           # Implementasi internal Prisma hasil generate
│   └── models/                             # Tipe dan query tiap model database
├── prisma/
│   ├── schema.prisma                       # Model, enum, dan relasi database
│   ├── seed.js                              # Seed awal yang menghapus lalu mengisi data
│   ├── demo-fixture.js                      # Definisi aktor/project/update demo
│   └── migrations/                          # 15 migrasi SQL dan migration_lock.toml
├── references/
│   ├── WhatsApp Image 2026-10-15 at 13.55.28.jpeg # Gambar referensi; isi tidak dianalisis sebagai kode
│   ├── WhatsApp Image 2026-10-15 at 13.55.29.jpeg # Gambar referensi; isi tidak dianalisis sebagai kode
│   ├── WhatsApp Image 2026-10-15 at 13.55.30.jpeg # Gambar referensi; isi tidak dianalisis sebagai kode
│   └── List Field Project ISP7.xlsx             # Spreadsheet referensi; isi tidak dianalisis sebagai kode
├── samples/
│   ├── ai-summary-prompt.md                 # Prompt/aturan format AI Summary
│   └── ai-summary-sample.json               # Contoh payload data untuk uji AI
├── scripts/
│   ├── create-admin.js                      # Membuat admin awal dari environment
│   ├── seed-demo.js                         # Memasukkan atau menyegarkan data demo
│   └── clear-updates.js                     # Skrip pembersih lama; ada ketidakcocokan model
├── src/
│   ├── app.js                               # Entry point Express dan pemasangan middleware/route
│   ├── constants/enums.js                   # Nilai enum yang dipakai API/validator
│   ├── controllers/                         # Query Prisma dan logika request
│   ├── lib/                                 # Prisma, tanggal, file, stage, stale, AI query, WhatsApp
│   ├── middlewares/                         # Autentikasi, izin, upload, validasi, error
│   ├── routes/                              # Pemetaan HTTP method/path ke controller
│   └── validators/                          # Schema Zod untuk body request dan intent AI
├── tests/dashboard-chat.test.js             # Tes node:test untuk validasi dan helper chatbot
└── public/index.html                        # Halaman UI uji satu file; markup, CSS, dan JS inline
```

Folder `node_modules/`, `.git/`, `uploads/`, dan build/runtime yang disebut di instruksi tidak dicantumkan. `references/` berisi tiga JPEG dan satu XLSX; ukuran file menunjukkan ini aset referensi, bukan modul yang dieksekusi. Direktori `.agents/` ada tetapi tidak berisi file pada pemeriksaan ini.

### Rincian file migrasi

| File | Perubahan skema yang dibawanya |
| --- | --- |
| `prisma/migrations/migration_lock.toml` | Menetapkan provider migrasi PostgreSQL. |
| `prisma/migrations/20261015084350_init/migration.sql` | Skema awal enum, master, user, project, dokumen, dan update. |
| `prisma/migrations/20261019034643_change_bp_pm_id_to_string/migration.sql` | Mengubah ID PM/BP dari sequence angka menjadi teks. |
| `prisma/migrations/20261019071148_add_role_business_partner/migration.sql` | Menambah nilai role `BUSINESS_PARTNER`. |
| `prisma/migrations/20261019090000_convert_master_ids_to_string/migration.sql` | Mengubah ID PM/BP dan referensinya di project menjadi teks. |
| `prisma/migrations/20261021031553_add_project_stages/migration.sql` | Menambah enum tahap/status tahap dan tabel `ProjectStage`. |
| `prisma/migrations/20261022031048_add_project_prioritas/migration.sql` | Membuat enum `Prioritas`. |
| `prisma/migrations/20261022032914_add_project_prioritas/migration.sql` | Menambah kolom prioritas pada project, default `MEDIUM`. |
| `prisma/migrations/20261023033409_add_update_modified_by/migration.sql` | Menambah relasi pencatat pada `ProjectUpdate`. |
| `prisma/migrations/20261027012903_add_daily_update/migration.sql` | Membuat tabel sementara `DailyUpdate`. |
| `prisma/migrations/20261028021757_merge_daily_update_into_project_update/migration.sql` | Menambah tanggal pada `ProjectUpdate`, menghapus tabel `DailyUpdate`. |
| `prisma/migrations/20261030120000_add_project_stage_history/migration.sql` | Menambah tabel riwayat perubahan tahap. |
| `prisma/migrations/20261102090000_add_auth_profiles/migration.sql` | Menambah hubungan akun ke profil PM/BP dan mengubah default role user. |
| `prisma/migrations/20261102100000_add_account_activation/migration.sql` | Menambah field aktivasi dan auth version pada user. |
| `prisma/migrations/20261104120000_add_project_unit_kerja/migration.sql` | Menambah enum dan array unit kerja/developer pada project. |
| `prisma/migrations/20261109120000_add_dashboard_ai_summary_cache/migration.sql` | Membuat tabel penyimpanan AI Summary. |

## 3. Penjelasan Per File

Untuk setiap file kode berikut, “digunakan oleh” menunjuk pemanggil/import langsung yang tampak dari kode. Prisma Client hasil generate dikelompokkan per model, tetapi tiap file disebut terpisah.

### Entry point dan konfigurasi

#### `src/app.js`
- **Fungsi utama**: Entry point server; memuat dotenv, Express, CORS, JSON parser, file statis, route, autentikasi global, 404/error handler, lalu listen.
- **Komponen penting**: `/health` publik; `/auth` dipasang sebelum middleware autentikasi; route lainnya terlindungi `authenticate`; `JWT_SECRET` harus minimal 32 karakter.
- **Input**: Environment dan request HTTP.
- **Output**: Server HTTP default port 3000.
- **Bergantung pada**: Express, cors, dotenv, seluruh router, `src/middlewares/auth.js`, `src/middlewares/error.js`.
- **Digunakan oleh**: Script `npm run dev` dan `npm start`.

#### `package.json`
- **Fungsi utama**: Menetapkan ESM, daftar dependency dan script operasional.
- **Komponen penting**: `dev`, `start`, `db:migrate`, `db:generate`, `db:seed`, `db:seed:demo`, `db:studio`, `db:create-admin`.
- **Input**: Perintah npm.
- **Output**: Menjalankan server, Prisma, atau script admin/seed.
- **Bergantung pada**: Express, Prisma, adapter `pg`, Zod, Multer, JWT, bcryptjs, tsx, dan dependency lain yang tercantum.
- **Digunakan oleh**: npm dan developer saat menjalankan proyek.

#### `package-lock.json`
- **Fungsi utama**: Mengunci versi dependency transitif agar instalasi konsisten.
- **Komponen penting**: Pohon paket hasil resolusi npm.
- **Input**: `package.json` saat npm install.
- **Output**: Versi dependency yang dipasang.
- **Bergantung pada**: npm registry dan deklarasi `package.json`.
- **Digunakan oleh**: `npm install`/`npm ci`.

#### `prisma.config.ts`
- **Fungsi utama**: Konfigurasi Prisma CLI.
- **Komponen penting**: Schema `prisma/schema.prisma`, direktori migrations, seed `tsx prisma/seed.js`, URL `DATABASE_URL`.
- **Input**: Environment.
- **Output**: Konfigurasi generate/migrate/seed.
- **Bergantung pada**: `dotenv`, `prisma/config`.
- **Digunakan oleh**: Prisma CLI.

#### `tsconfig.json`
- **Fungsi utama**: Pengaturan TypeScript untuk pemeriksaan/editor; tidak menghasilkan file (`noEmit`).
- **Komponen penting**: ES2023, ESM, bundler resolution, allowJs.
- **Input**: File TS/JS.
- **Output**: Aturan pemeriksaan tipe.
- **Bergantung pada**: TypeScript tooling.
- **Digunakan oleh**: Editor dan tooling TypeScript/Prisma.

### Constants, library, middleware, validator

#### `src/constants/enums.js`
- **Fungsi utama**: Sumber nilai yang diizinkan di lapisan aplikasi untuk kategori, jenis, status, tahap komite, status tahap, prioritas, dan developer unit.
- **Komponen penting**: `KATEGORI`, `JENIS`, `STATUS`, `TAHAP`, `STATUS_TAHAPAN`, `PRIORITAS`, `UNIT_KERJA_DEVELOPER`.
- **Input**: Tidak ada.
- **Output**: Array enum untuk schema, controller, dan prompt AI.
- **Bergantung pada**: Tidak ada modul lokal.
- **Digunakan oleh**: Validator project/daily/chat, controller project/dashboard/chat/master.

#### `src/lib/prisma.js`
- **Fungsi utama**: Membuat satu Prisma Client menggunakan PostgreSQL driver adapter.
- **Komponen penting**: `PrismaPg({ connectionString: DATABASE_URL })`, singleton `prisma`.
- **Input**: `DATABASE_URL`.
- **Output**: Client Prisma.
- **Bergantung pada**: `@prisma/adapter-pg`, `generated/prisma/client`.
- **Digunakan oleh**: Semua controller, middleware auth/project, dan script database.

#### `src/lib/dates.js`
- **Fungsi utama**: Menghasilkan tanggal hari ini dalam zona Asia/Jakarta.
- **Komponen penting**: `todayWIB()` menghasilkan `YYYY-MM-DD`.
- **Input**: Jam sistem.
- **Output**: String tanggal WIB.
- **Bergantung pada**: `Intl.DateTimeFormat`.
- **Digunakan oleh**: Daily Update dan AI Summary.

#### `src/lib/files.js`
- **Fungsi utama**: Menentukan direktori upload dan menghapus file fisik.
- **Komponen penting**: `UPLOAD_DIR` dari `process.cwd()/uploads`; `removeFiles()` mengabaikan file yang sudah tidak ada.
- **Input**: Nama file acak.
- **Output**: Direktori serta efek hapus disk.
- **Bergantung pada**: `node:path`, `node:fs`.
- **Digunakan oleh**: Middleware upload, controller project dan document.

#### `src/lib/stages.js`
- **Fungsi utama**: Menormalkan dan menghitung tahapan komite.
- **Komponen penting**: `buildStages()` menghasilkan tiga tahap default; `currentStageFilter()` membangun kondisi Prisma tahap saat ini; `getCurrentStage()` memilih tahap belum selesai pertama atau `SELESAI`.
- **Input**: Array tahap dan status.
- **Output**: Baris tahap atau klausa filter.
- **Bergantung pada**: `src/constants/enums.js`.
- **Digunakan oleh**: Project controller, chatbot controller, `src/lib/dashboardChat.js`, test, fixture seed.

#### `src/lib/staleProjects.js`
- **Fungsi utama**: Aturan bersama untuk project aktif tanpa update terbaru.
- **Komponen penting**: `staleProjectWhere()` mengecualikan DRAFT/SELESAI dan memeriksa update sejak cutoff; `latestProgressAt()`, `hoursWithoutProgress()`, `sortStaleProjects()` menghitung dan mengurutkan umur update.
- **Input**: Cutoff, project beserta updates, waktu sekarang.
- **Output**: Filter Prisma, timestamp, jam tanpa update, urutan project.
- **Bergantung pada**: Prisma shape/status database.
- **Digunakan oleh**: Dashboard controller, chatbot controller, tes chatbot.

#### `src/lib/dashboardChat.js`
- **Fungsi utama**: Mengubah intent/filter chatbot yang telah divalidasi menjadi `where` Prisma.
- **Komponen penting**: Filter status/priority/PM/BP/developer/nama-kode, stage saat ini, dan project stale.
- **Input**: Filter, nama intent, cutoff.
- **Output**: Objek `where` untuk Prisma; tidak menghasilkan SQL.
- **Bergantung pada**: `stages.js`, `staleProjects.js`.
- **Digunakan oleh**: `src/controllers/dashboardChat.controller.js`, test.

#### `src/lib/whatsapp.js`
- **Fungsi utama**: Menyusun teks Daily Update untuk disalin/dibuka melalui WhatsApp; tidak mengirim WhatsApp API.
- **Komponen penting**: Label/status emoji, pemecah baris bullet, `buildWhatsAppText()`.
- **Input**: Data project/update dan tanggal ISO.
- **Output**: Teks biasa berformat WhatsApp.
- **Bergantung pada**: `Intl.DateTimeFormat`.
- **Digunakan oleh**: `src/controllers/dailyUpdate.controller.js`.

#### `src/middlewares/auth.js`
- **Fungsi utama**: Verifikasi Bearer JWT, mengambil user terbaru, memeriksa role dan assignment project.
- **Komponen penting**: `authenticate`, `requireRole`, `canEditProject`, `authorizeProject`.
- **Input**: Header Authorization, JWT_SECRET, ID user/project, request body.
- **Output**: `req.user`, `req.project`, atau respons 401/403/404.
- **Bergantung pada**: `jsonwebtoken`, Prisma.
- **Digunakan oleh**: `app.js`, route auth, project route dan controller daily update/document.

#### `src/middlewares/ensureProject.js`
- **Fungsi utama**: Memastikan ID project valid dan record tersedia.
- **Komponen penting**: Middleware `ensureProject`.
- **Input**: `req.params.id`.
- **Output**: Lanjut route atau error 400/404.
- **Bergantung pada**: Prisma.
- **Digunakan oleh**: Route project untuk membaca/mengunggah dokumen.

#### `src/middlewares/error.js`
- **Fungsi utama**: Respons fallback untuk route tidak dikenal dan exception.
- **Komponen penting**: `notFound`, `errorHandler`; menerjemahkan JSON parse, Multer, serta Prisma P2002/P2003.
- **Input**: Error Express/Multer/Prisma.
- **Output**: JSON error dengan status HTTP yang sesuai.
- **Bergantung pada**: Express error shape dan Prisma error code.
- **Digunakan oleh**: `src/app.js` setelah semua router.

#### `src/middlewares/upload.js`
- **Fungsi utama**: Menerima upload ke disk dengan batas file dan ekstensi.
- **Komponen penting**: Maks 10 file, 10 MB/file; field multipart `files`; nama file disk UUID.
- **Input**: `multipart/form-data`.
- **Output**: `req.files`, file di `uploads/`, atau error upload.
- **Bergantung pada**: Multer, `node:path`, `node:crypto`, `src/lib/files.js`.
- **Digunakan oleh**: `src/routes/project.routes.js`.

#### `src/middlewares/validate.js`
- **Fungsi utama**: Memvalidasi dan menormalisasi body menggunakan Zod.
- **Komponen penting**: Factory `validate(schema)`; mengisi kembali `req.body` dengan hasil parse.
- **Input**: Schema dan body HTTP.
- **Output**: Body tervalidasi atau 400 dengan daftar field error.
- **Bergantung pada**: Zod schema yang disediakan caller.
- **Digunakan oleh**: Route project/master/dashboard/daily update.

#### `src/validators/project.validator.js`
- **Fungsi utama**: Aturan body create/edit project dan update stage.
- **Komponen penting**: `createProjectSchema`, `updateProjectSchema`, `updateStagesSchema`; kategori/status/date/ID/developer/stage dan aturan Addendum wajib kode.
- **Input**: Body JSON project.
- **Output**: Data tervalidasi untuk controller.
- **Bergantung pada**: Zod, `src/constants/enums.js`.
- **Digunakan oleh**: `src/routes/project.routes.js`.

#### `src/validators/dailyUpdate.validator.js`
- **Fungsi utama**: Memvalidasi preview dan penyimpanan update 1–10 project.
- **Komponen penting**: `previewDailyUpdatesSchema`, `createDailyUpdatesSchema`; ID unik, teks maksimum 1000 karakter.
- **Input**: `items` request.
- **Output**: Data update yang sudah dinormalisasi.
- **Bergantung pada**: Zod, enum status.
- **Digunakan oleh**: `src/routes/dailyUpdate.routes.js`.

#### `src/validators/master.validator.js`
- **Fungsi utama**: Memvalidasi nama PM/BP/unit.
- **Komponen penting**: `masterSchema`, trim, panjang 1–100.
- **Input**: Body `{ nama }`.
- **Output**: Nama tervalidasi.
- **Bergantung pada**: Zod.
- **Digunakan oleh**: `src/routes/master.routes.js`.

#### `src/validators/dashboardChat.validator.js`
- **Fungsi utama**: Memvalidasi pesan pengguna dan JSON intent dari model.
- **Komponen penting**: `dashboardChatMessageSchema` (1–500 karakter); `dashboardChatIntentSchema` (intent, filter enum, konflik filter).
- **Input**: Pesan dan objek JSON hasil model.
- **Output**: Objek intent aman untuk query.
- **Bergantung pada**: Zod, enum aplikasi.
- **Digunakan oleh**: Dashboard route/controller, test.

### Routes

#### `src/routes/auth.routes.js`
- **Fungsi utama**: Mendefinisikan endpoint login, aktivasi, profil, password, dan administrasi pengguna.
- **Komponen penting**: Schema inline Zod; endpoint admin memakai `requireRole("ADMIN")`.
- **Input**: Request `/auth/*`.
- **Output**: Memanggil handler auth.
- **Bergantung pada**: Router Express, `auth.controller.js`, middleware auth.
- **Digunakan oleh**: `src/app.js`.

#### `src/routes/project.routes.js`
- **Fungsi utama**: Route daftar, detail, create/edit/delete project, committee stages, dokumen project.
- **Komponen penting**: Otorisasi project, validator, Multer; route `check-code` diletakkan sebelum `/:id`.
- **Input**: Request `/projects/*`.
- **Output**: Controller project/document.
- **Bergantung pada**: Project/document controller, middleware, validator.
- **Digunakan oleh**: `src/app.js`.

#### `src/routes/document.routes.js`
- **Fungsi utama**: Route download dan delete dokumen.
- **Komponen penting**: `GET /:id/download`, `DELETE /:id`.
- **Input**: Request `/documents/*`.
- **Output**: File download atau JSON controller.
- **Bergantung pada**: `document.controller.js`.
- **Digunakan oleh**: `src/app.js`.

#### `src/routes/master.routes.js`
- **Fungsi utama**: Route enum dan CRUD PM/BP/unit.
- **Komponen penting**: Loop konfigurasi resource; GET terbuka untuk user login, mutasi hanya Admin.
- **Input**: Request `/master/*`.
- **Output**: Controller master.
- **Bergantung pada**: `master.controller.js`, `masterData.controller.js`, validator/auth middleware.
- **Digunakan oleh**: `src/app.js`.

#### `src/routes/dailyUpdate.routes.js`
- **Fungsi utama**: Route daftar riwayat, preview teks, dan menyimpan update harian.
- **Komponen penting**: Validasi schema preview/create.
- **Input**: Request `/daily-updates/*`.
- **Output**: Controller daily update.
- **Bergantung pada**: `dailyUpdate.controller.js`, validator.
- **Digunakan oleh**: `src/app.js`.

#### `src/routes/dashboard.routes.js`
- **Fungsi utama**: Route dashboard, AI Summary tersimpan/generate, dan chatbot.
- **Komponen penting**: `GET /`, `GET/POST /ai-summary`, `POST /chat`.
- **Input**: Request `/dashboard/*`.
- **Output**: Controller dashboard/chat.
- **Bergantung pada**: Dashboard controllers dan validator chat.
- **Digunakan oleh**: `src/app.js`.

### Controllers

#### `src/controllers/auth.controller.js`
- **Fungsi utama**: Login, aktivasi akun, ganti password, dan pengelolaan akun Admin.
- **Komponen penting**: bcrypt hash, JWT 8 jam, activation token hash sekali pakai 24 jam, authVersion untuk mencabut sesi lama, `safeUser` untuk menyaring rahasia.
- **Input**: Body auth dan `req.user`.
- **Output**: JWT/profil/token aktivasi dan perubahan DB.
- **Bergantung pada**: Prisma, crypto, bcryptjs, jsonwebtoken.
- **Digunakan oleh**: `src/routes/auth.routes.js`.

#### `src/controllers/project.controller.js`
- **Fungsi utama**: Query CRUD project, filter/pagination, cek kode, dan update tahap.
- **Komponen penting**: `projectInclude`; `getProjects`, `getProjectById`, `createProject`, `updateProject`, `deleteProject`, `updateStages`; stage history dibuat dalam transaksi saat ada perubahan nyata.
- **Input**: Query/path/body, `req.user`.
- **Output**: JSON project dan mutasi database/file.
- **Bergantung pada**: Prisma, enum, files, stages.
- **Digunakan oleh**: `src/routes/project.routes.js`.

#### `src/controllers/document.controller.js`
- **Fungsi utama**: Simpan metadata upload, daftar, download, dan hapus dokumen.
- **Komponen penting**: File fisik disimpan lokal; DB transaction untuk metadata; file dibersihkan bila simpan metadata gagal; pemeriksaan hak edit saat menghapus.
- **Input**: `req.files`, ID project/dokumen.
- **Output**: Metadata JSON atau transfer file.
- **Bergantung pada**: Prisma, `src/lib/files.js`, `canEditProject`, `node:fs`, `node:path`.
- **Digunakan oleh**: Project/document routes.

#### `src/controllers/master.controller.js`
- **Fungsi utama**: Mengembalikan enum dan daftar sederhana master.
- **Komponen penting**: `listOf()` dan `getEnums()`.
- **Input**: GET `/master/*`.
- **Output**: Daftar berurut atau nilai enum.
- **Bergantung pada**: Prisma, enum constants.
- **Digunakan oleh**: `src/routes/master.routes.js`.

#### `src/controllers/masterData.controller.js`
- **Fungsi utama**: Factory CRUD bersama untuk Project Manager, Business Partner, dan Unit.
- **Komponen penting**: `nextCode()`, `makeCrud()`; nama duplikat case-insensitive, ID PM/BP berprefix, penghapusan ditolak bila masih direferensikan.
- **Input**: Body nama dan path ID.
- **Output**: Data master/JSON error.
- **Bergantung pada**: Prisma.
- **Digunakan oleh**: `src/routes/master.routes.js`.

#### `src/controllers/dailyUpdate.controller.js`
- **Fungsi utama**: Preview dan simpan update untuk banyak project, mengambil riwayat, membuat teks WhatsApp.
- **Komponen penting**: `loadProjects`, `composeText`, `previewDailyUpdates`, `createDailyUpdates`, `listDailyUpdates`; penyimpanan multi-update satu transaksi dan mencatat `modifiedById`.
- **Input**: Items update dan projectId/limit.
- **Output**: Riwayat, teks WhatsApp, update DB/status project.
- **Bergantung pada**: Prisma, `whatsapp.js`, `dates.js`, `canEditProject`.
- **Digunakan oleh**: `src/routes/dailyUpdate.routes.js`.

#### `src/controllers/dashboard.controller.js`
- **Fungsi utama**: Ringkasan dashboard serta cache/generasi AI Summary.
- **Komponen penting**: `getDashboard` memakai count/groupBy dan stale helper; `getAiSummary` membaca cache dan membandingkan hash; `createAiSummary` mengagregasi data, mengirim payload terpilih ke model HTTPS, memvalidasi/sanitasi hasil, menyimpan JSON.
- **Input**: Database project/update/stage dan konfigurasi LLM saat generate.
- **Output**: Agregat dashboard, summary, timestamps, flag data stale.
- **Bergantung pada**: Prisma, crypto, enums, date/stale helpers, DeepSeek-compatible chat completions.
- **Digunakan oleh**: `src/routes/dashboard.routes.js`.

#### `src/controllers/dashboardChat.controller.js`
- **Fungsi utama**: Chatbot baca-saja: model hanya memetakan bahasa pengguna menjadi intent terbatas; server membentuk query Prisma dan menyusun jawaban/sumber.
- **Komponen penting**: `getIntent`, `buildDashboardChatWhere`, project select minimal, cabang count/list/latest/stale/clarify/unsupported; tidak menyimpan percakapan.
- **Input**: Pesan maksimal 500 karakter, LLM config, data DB.
- **Output**: Jawaban dan sumber project; query hanya Prisma terkontrol, bukan SQL dari model.
- **Bergantung pada**: Prisma, enums, stages, stale helper, dashboardChat helper, validator intent.
- **Digunakan oleh**: `src/routes/dashboard.routes.js`; hasilnya dipakai UI bila panel diaktifkan.

### Script dan data uji

#### `scripts/create-admin.js`
- **Fungsi utama**: Membuat admin awal jika belum ada Admin.
- **Komponen penting**: Memvalidasi `BOOTSTRAP_ADMIN_*`, hash password, menolak jika admin sudah ada.
- **Input**: Nama/email/password dari environment.
- **Output**: Record User Admin.
- **Bergantung pada**: dotenv, crypto, bcryptjs, Prisma.
- **Digunakan oleh**: `npm run db:create-admin`.

#### `scripts/seed-demo.js`
- **Fungsi utama**: Menyegarkan fixture demo delapan project dan 40 update dengan actor demo.
- **Komponen penting**: Assertion host hanya lokal dan bukan production; transaksi; cek tidak ada project asing/duplikat sebelum mutasi; menghapus update/stage/history project fixture dan cache summary.
- **Input**: `prisma/demo-fixture.js`, database lokal.
- **Output**: Data master/aktor/project/stage/history/update demo; dokumen dan akun login yang sudah ada dipertahankan.
- **Bergantung pada**: Prisma, `src/lib/prisma.js`, fixture.
- **Digunakan oleh**: `npm run db:seed:demo`.

#### `scripts/clear-updates.js`
- **Fungsi utama**: Tampaknya dimaksudkan menghapus seluruh DailyUpdate dan ProjectUpdate.
- **Komponen penting**: Memanggil `prisma.dailyUpdate.deleteMany()` lalu `projectUpdate.deleteMany()`.
- **Input**: Database.
- **Output**: Penghapusan riwayat.
- **Bergantung pada**: Prisma.
- **Digunakan oleh**: Tidak ada caller/script npm yang ditemukan.

#### `prisma/seed.js`
- **Fungsi utama**: Seed awal contoh PM/BP/unit/project dan dua riwayat.
- **Komponen penting**: Menghapus semua dokumen, update, stage, project, master, dan user sebelum mengisi ulang; stage dibentuk melalui `buildStages()`.
- **Input**: Tidak ada fixture eksternal; konstanta tertulis di script.
- **Output**: Database contoh dari awal.
- **Bergantung pada**: Prisma, `src/lib/prisma.js`, `src/lib/stages.js`.
- **Digunakan oleh**: Perintah seed Prisma dari `prisma.config.ts` / `npm run db:seed`.

#### `prisma/demo-fixture.js`
- **Fungsi utama**: Data deklaratif untuk aktor dan delapan project demo beserta tahapan, perubahan tahap, update teks, tanggal dan pencatat.
- **Komponen penting**: Helper `upd`, `stage`, `stageChange`; ekspor `demoActors`, `demoProjects`.
- **Input**: Tidak ada.
- **Output**: Array data fixture.
- **Bergantung pada**: Tidak ada modul lokal.
- **Digunakan oleh**: `scripts/seed-demo.js`.

#### `tests/dashboard-chat.test.js`
- **Fungsi utama**: Tes unit Node bawaan untuk validasi chat, filter Prisma, stage saat ini, dan umur update.
- **Komponen penting**: `node:test`, `assert`; tidak memanggil database atau model eksternal.
- **Input**: Objek uji tetap.
- **Output**: Hasil tes.
- **Bergantung pada**: Validator dan helper chat/stage/stale.
- **Digunakan oleh**: Runner `node --test`; belum ada script `test` di package.json.

#### `public/index.html`
- **Fungsi utama**: Frontend uji untuk auth, dashboard, upload, update, daftar project, konfigurasi master/akun.
- **Komponen penting**: Semua HTML/CSS/JS berada dalam satu file; `api()` menambahkan Bearer token; `sessionStorage` menyimpan token; render dan handler menggunakan vanilla JavaScript; panel chatbot ada di markup dengan atribut `hidden`.
- **Input**: Interaksi pengguna dan API backend.
- **Output**: Halaman HTML statis, request REST/multipart, preview/update UI.
- **Bergantung pada**: Endpoint API, sessionStorage, browser fetch/dialog/clipboard; tidak menggunakan framework frontend eksternal.
- **Digunakan oleh**: Express static middleware melalui `GET /`.

#### `samples/ai-summary-prompt.md`
- **Fungsi utama**: Contoh instruksi/guideline untuk format dan gaya AI Summary.
- **Komponen penting**: Melarang fakta rekaan, menentukan periode/stale rule, maksimal tiga perhatian dan memberi format ringkasan/rekomendasi berbahasa Indonesia.
- **Input**: Dibaca manusia saat menguji prompt; controller tidak mengimpornya.
- **Output**: Referensi prompt.
- **Bergantung pada**: Tidak ada.
- **Digunakan oleh**: Tidak ada pemanggilan otomatis yang ditemukan.

#### `samples/ai-summary-sample.json`
- **Fungsi utama**: Payload portfolio sintetis untuk eksperimen model/prompt.
- **Komponen penting**: Metadata 28 project, status/prioritas, tanggal, PM, stage, blocker, dan perubahan periode. Prompt juga menyebut beberapa fakta acuan untuk memeriksa ringkasan.
- **Input**: Data contoh statis.
- **Output**: JSON referensi.
- **Bergantung pada**: Tidak ada.
- **Digunakan oleh**: Tidak ada impor otomatis yang ditemukan.

#### `docs/API.md`
- **Fungsi utama**: Dokumentasi detail route, auth, query/body, respons/error, enum, dan TODO integrasi.
- **Komponen penting**: Contoh curl dan penjelasan seluruh endpoint.
- **Input**: Implementasi route/controller/validator/schema sebagai sumber penyusunan.
- **Output**: Referensi integrasi REST.
- **Bergantung pada**: Tidak dijalankan aplikasi.
- **Digunakan oleh**: Developer frontend/backend.

#### `docs/openapi.yaml`
- **Fungsi utama**: Spesifikasi OpenAPI 3.0.3 untuk route dan skema request/response.
- **Komponen penting**: Path publik/auth, components, bearerAuth, request body dan error schema.
- **Input**: Kontrak API implementasi.
- **Output**: Dapat dibaca tooling OpenAPI; tidak ada Swagger UI/package yang terpasang.
- **Bergantung pada**: Tidak dijalankan backend.
- **Digunakan oleh**: Tool dokumentasi/klien API secara manual.

#### `PROJECT_MEMORY.md`
- **Fungsi utama**: Catatan konteks historis, keputusan, troubleshooting dan rencana awal.
- **Komponen penting**: Riwayat status fitur dan keputusan produk.
- **Input**: Catatan kerja sebelumnya.
- **Output**: Konteks bagi maintainer.
- **Bergantung pada**: Tidak ada.
- **Digunakan oleh**: Manusia/agent sebagai referensi, bukan kode runtime.

### Prisma Client hasil generate

Semua file di bawah dibuat otomatis oleh Prisma dari `prisma/schema.prisma`; jangan diedit manual. Mereka diimpor melalui `generated/prisma/client.ts` oleh `src/lib/prisma.js`. Inputnya schema Prisma; outputnya API client, model, enum, dan tipe query untuk operasi database.

| File | Fungsi khusus | Bergantung pada | Digunakan oleh |
| --- | --- | --- | --- |
| `generated/prisma/client.ts` | Entry point Prisma Client server dan ekspor model/enum. | Modul internal dan model generated. | `src/lib/prisma.js`. |
| `generated/prisma/browser.ts` | Entry point tipe yang aman untuk konteks browser, bukan koneksi DB. | Model, enum, input types. | Tidak ada impor langsung yang ditemukan. |
| `generated/prisma/commonInputTypes.ts` | Filter, sort, aggregate dan input types bersama. | Prisma namespace/types. | Modul generated lain. |
| `generated/prisma/enums.ts` | Enum TS untuk skema Prisma. | Tidak ada kode lokal. | Client/model generated. |
| `generated/prisma/models.ts` | Barrel export semua model. | File di `models/`. | Client generated. |
| `generated/prisma/internal/class.ts` | Implementasi class Prisma Client. | Runtime Prisma dan namespace internal. | `client.ts`. |
| `generated/prisma/internal/prismaNamespace.ts` | Namespace runtime/tipe Prisma untuk server. | Types dan runtime generated. | Client/model generated. |
| `generated/prisma/internal/prismaNamespaceBrowser.ts` | Namespace Prisma untuk browser/types. | Types generated. | `browser.ts`. |
| `generated/prisma/models/BusinessPartner.ts` | Tipe/query untuk master BusinessPartner. | Namespace/common types. | Client/models barrel; query dari controller lewat Prisma Client. |
| `generated/prisma/models/DashboardAiSummary.ts` | Tipe/query cache AI Summary. | Namespace/common types. | Prisma Client, `dashboard.controller.js`. |
| `generated/prisma/models/Document.ts` | Tipe/query dokumen. | Namespace/common types. | Prisma Client, document/project controller. |
| `generated/prisma/models/Project.ts` | Tipe/query model utama Project. | Namespace/common types dan relasi model. | Prisma Client dan semua controller project/dashboard. |
| `generated/prisma/models/ProjectManager.ts` | Tipe/query master PM. | Namespace/common types. | Prisma Client, auth/master controller. |
| `generated/prisma/models/ProjectStage.ts` | Tipe/query tahap komite. | Namespace/common types. | Prisma Client, project/dashboard controller. |
| `generated/prisma/models/ProjectStageHistory.ts` | Tipe/query riwayat perubahan tahap. | Namespace/common types. | Prisma Client, project/dashboard controller. |
| `generated/prisma/models/ProjectUpdate.ts` | Tipe/query riwayat update project. | Namespace/common types. | Prisma Client, daily/dashboard controller. |
| `generated/prisma/models/Unit.ts` | Tipe/query unit pengusul. | Namespace/common types. | Prisma Client, master/project controller. |
| `generated/prisma/models/User.ts` | Tipe/query akun aplikasi. | Namespace/common types. | Prisma Client, auth controller/middleware. |

## 4. Diagram Hubungan Antar File

```mermaid
flowchart TD
  Browser[Browser / React frontend teman] -->|HTTP JSON atau multipart + Bearer JWT| Express[src/app.js]
  UI[public/index.html halaman uji] -->|fetch API| Express
  Express -->|mount| AuthRoute[src/routes/auth.routes.js]
  Express -->|authenticate global| AuthMW[src/middlewares/auth.js]
  Express -->|mount| Routes[src/routes/*routes.js]
  Routes -->|validate Zod / role / project| MW[src/middlewares/*]
  Routes -->|dispatch| Controllers[src/controllers/*]
  Controllers -->|query/transaction| Prisma[src/lib/prisma.js]
  Prisma -->|generated client| Generated[generated/prisma/*]
  Generated -->|SQL via adapter| DB[(PostgreSQL)]
  ProjectController[src/controllers/project.controller.js] -->|stage/filter helpers| Stages[src/lib/stages.js]
  ProjectController -->|hapus file project| Files[src/lib/files.js]
  DailyController[src/controllers/dailyUpdate.controller.js] -->|format teks| WhatsApp[src/lib/whatsapp.js]
  DailyController -->|tanggal WIB| Dates[src/lib/dates.js]
  DocumentController[src/controllers/document.controller.js] -->|upload/download/delete| Disk[(uploads/)]
  DocumentController --> Files
  DashboardController[src/controllers/dashboard.controller.js] -->|agregasi/cache| DB
  DashboardController -->|HTTPS chat completions, hanya saat generate| LLM[DeepSeek / compatible API]
  ChatController[src/controllers/dashboardChat.controller.js] -->|pertanyaan saja → intent JSON| LLM
  ChatController -->|intent divalidasi lalu Prisma where| ChatHelper[src/lib/dashboardChat.js]
  ChatHelper --> Stages
  ChatHelper --> Stale[src/lib/staleProjects.js]
  ChatController -->|query data dan bentuk jawaban| DB
  Config[.env / environment] -->|DATABASE_URL| Prisma
  Config -->|JWT_SECRET| AuthMW
  Config -->|LLM_BASE_URL / LLM_API_KEY / LLM_MODEL| DashboardController
  Config -->|LLM config| ChatController
  Validators[src/validators/*] -->|schema| Routes
  Enums[src/constants/enums.js] --> Validators
  Enums --> Controllers
```

## 5. Alur Eksekusi

### Startup server

1. npm menjalankan `tsx watch src/app.js` atau `tsx src/app.js`.
2. `app.js` memuat `.env`, membuat Express, memasang CORS, JSON parser, dan file statis `public/`.
3. `/health` dan router `/auth` dipasang; autentikasi global lalu melindungi `/projects`, `/documents`, `/master`, `/daily-updates`, dan `/dashboard`.
4. Sebelum listen, server memeriksa `JWT_SECRET` minimal 32 karakter. Server kemudian listen pada `PORT` atau 3000.
5. Saat controller pertama memakai Prisma, `src/lib/prisma.js` menyediakan client berbasis PostgreSQL adapter dan `DATABASE_URL`.

### Login dan request API

1. Browser mengirim email/password ke `POST /auth/login`.
2. Controller menormalisasi email, membandingkan password dengan bcrypt, lalu mengeluarkan JWT berumur 8 jam.
3. Frontend menyimpan JWT di `sessionStorage` dan mengirim `Authorization: Bearer ...`.
4. `authenticate` memverifikasi JWT dan memuat ulang user dari DB; `authVersion` memastikan token lama bisa dicabut.
5. Route memeriksa role, assignment, dan Zod schema sebelum controller berjalan.

### Create/edit project dan tahap

1. Frontend mengambil enum/master untuk pilihan dropdown.
2. `POST /projects` memvalidasi body, memeriksa hak PM/BP membuat atas profil dirinya dan kode unik, kemudian membuat project beserta tiga stage dalam Prisma.
3. `PUT /projects/:id` mengubah field project; perubahan status tidak termasuk kontrak edit ini.
4. `PUT /projects/:id/stages` meng-upsert tahap secara parsial dalam transaksi; hanya perubahan aktual menulis `ProjectStageHistory` beserta pencatat.
5. Pembacaan daftar/detail mengembalikan relasi PM/BP/unit/stages serta update/dokumen sesuai endpoint.

### Upload dan pengelolaan dokumen

1. Request ke `POST /projects/:id/documents` harus lolos autentikasi dan izin project.
2. Multer mengecek ekstensi dan batas jumlah/ukuran, menyimpan file UUID ke `uploads/`.
3. Controller menyimpan nama asli, nama disk, ukuran, dan MIME type ke tabel `Document` dalam transaksi.
4. Jika transaksi gagal, file disk yang baru diterima dibersihkan. Download memakai record DB untuk membentuk path dan nama download; delete menghapus record dan file fisik.

### Daily Update

1. Frontend dapat meminta `POST /daily-updates/preview`; backend memeriksa project/izin dan menyusun teks WhatsApp tanpa menulis.
2. `POST /daily-updates` memvalidasi hingga 10 item unik, memastikan semua project ada dan boleh diedit.
3. Dalam satu transaksi backend memperbarui status project bila berubah, memperbarui `updatedAt`, menyimpan `ProjectUpdate` dan user pencatat.
4. `buildWhatsAppText()` merangkai status, prioritas, PM/BP, PIC, target, progress, kendala dan next action; hasil dikembalikan agar bisa disalin/dibuka di WhatsApp.
5. `GET /daily-updates?projectId=...` membaca riwayat terbaru.

### Dashboard dan AI Summary

1. `GET /dashboard` menjalankan count/groupBy status dan stage, mengambil lima prioritas teratas, serta mencari project aktif yang melewati 24 jam tanpa update.
2. `GET /dashboard/ai-summary` membaca hasil tersimpan dari `DashboardAiSummary`; tidak memanggil model. Hash project dipakai untuk menentukan apakah data berubah.
3. Hanya `POST /dashboard/ai-summary` yang mengumpulkan agregat dan kandidat perhatian, mengirim payload beserta instruksi JSON ke endpoint model HTTPS, memeriksa bentuk jawaban, mengaitkan ID project ke data DB, lalu menyimpan hasil, waktu data, dan hash.
4. LLM config dan API key hanya dibaca backend. `public/index.html` menampilkan tombol untuk membuat summary ulang.

### Chatbot baca-saja

1. UI mengirim pertanyaan maksimal 500 karakter ke `POST /dashboard/chat`; percakapan hanya berada di state halaman dan tidak disimpan DB.
2. DeepSeek hanya menerima pertanyaan dan instruksi untuk memilih intent/filter terbatas; model tidak menerima dump data project.
3. Server memvalidasi JSON intent dengan Zod. Bila tidak valid, request gagal dan query tidak dijalankan.
4. Helper mengubah intent yang sah menjadi filter Prisma; backend mengambil field minimum dan merakit jawaban/sumber dari hasil database.
5. Chatbot tidak membuat SQL dan tidak memiliki operasi tulis. Panel UI saat ini memiliki `hidden`; endpoint backend tetap aktif.

## 6. Konfigurasi & Dependensi Eksternal

### Environment variables

| Nama | Fungsi | Status |
| --- | --- | --- |
| `PORT` | Port HTTP; default 3000. | Opsional |
| `DATABASE_URL` | Koneksi PostgreSQL untuk PrismaPg dan Prisma CLI. | Wajib |
| `JWT_SECRET` | Menandatangani/verifikasi JWT; server mensyaratkan minimal 32 karakter. | Wajib |
| `LLM_BASE_URL` | Base URL API chat completions yang kompatibel. | Wajib untuk fitur AI |
| `LLM_API_KEY` | Kredensial model AI, hanya server. | Wajib untuk fitur AI |
| `LLM_MODEL` | Nama model yang dipakai API. | Wajib untuk fitur AI |
| `BOOTSTRAP_ADMIN_NAME` | Nama admin awal pada script. | Hanya saat menjalankan create-admin |
| `BOOTSTRAP_ADMIN_EMAIL` | Email admin awal. | Hanya saat menjalankan create-admin |
| `BOOTSTRAP_ADMIN_PASSWORD` | Password admin awal; script memvalidasi 8–72 karakter/byte sesuai logika. | Hanya saat menjalankan create-admin |

File `.env` tidak boleh dibagikan atau dimasukkan ke dokumentasi bersama nilai rahasianya.

### Dependency/service

- **PostgreSQL**: penyimpanan utama project, user, relasi master, dokumen metadata, update, stages/history, dan cache AI Summary.
- **Filesystem lokal**: konten dokumen di `uploads/`; database hanya menyimpan metadata dan nama file acak.
- **DeepSeek-compatible API**: dipanggil untuk intent chatbot setelah pesan pengguna, dan untuk AI Summary hanya saat generate ulang. Endpoint diwajibkan HTTPS.
- **Browser APIs**: Fetch, sessionStorage, dialog, clipboard, drag-and-drop; halaman uji tidak memakai bundler/framework.
- **Prisma generator**: source generated client berada di `generated/prisma/`; schema berada di `prisma/schema.prisma`.

## 7. Catatan & Hal yang Perlu Diperhatikan

- `PROJECT_MEMORY.md` bersifat historis dan beberapa bagian jelas tertinggal: antara lain menyebut login/dashboard belum dibuat dan skema/route lama. Untuk kondisi runtime, gunakan kode, `prisma/schema.prisma`, migrasi, lalu `docs/API.md`/`docs/openapi.yaml` yang lebih baru.
- `.env` berisi konfigurasi rahasia. Dokumentasi ini hanya memuat nama variabel.
- `app.js` memakai `cors()` tanpa daftar origin; ini menerima semua origin. Batasi origin sebelum deployment.
- Upload hanya membatasi ekstensi, bukan memeriksa signature isi file. File tersimpan pada disk lokal sehingga backup/storage production perlu ditentukan.
- `scripts/clear-updates.js` mencoba memanggil `prisma.dailyUpdate`, sementara model `DailyUpdate` sudah tidak ada pada schema saat ini dan migrasi 20261028021757 telah menghapus tabelnya. Script ini tidak terdaftar di npm dan berpotensi gagal jika dijalankan.
- `prisma/seed.js` bersifat destruktif: menghapus dokumen, riwayat, project, master dan user sebelum seed. `scripts/seed-demo.js` juga menghapus/membuat ulang records fixture tertentu dan cache summary. Jalankan hanya pada database yang memang ditujukan untuk data demo.
- `src/controllers/masterData.controller.js` menghasilkan ID berikutnya dengan membaca ID lalu menambah satu; dua request bersamaan dapat bersaing dan salah satunya bisa terkena konflik unique.
- Aturan enum ada di dua tempat: `prisma/schema.prisma` dan `src/constants/enums.js`; perubahan nilai harus menjaga keduanya cocok.
- Hanya ada satu test file yang ditemukan, untuk helper/validator chatbot. Tidak ada script `test` di `package.json`; coverage controller, auth, DB integration, dan UI tidak terlihat.
- Chatbot UI tersembunyi dengan atribut HTML, tetapi API `/dashboard/chat` masih terpasang dan terautentikasi. AI Summary tetap terlihat dan hanya tombol generate yang memanggil model.
- Penentuan current stage menggunakan urutan PRA_KOMITE → KOMITE_TI_B → KOMITE_TI_A; jika semua selesai hasilnya `SELESAI`. Definisi stale menggunakan cutoff 24 jam yang sama pada dashboard/chat helper, mengecualikan DRAFT/SELESAI.
- `references/` dan `samples/` adalah materi rujukan, bukan bagian alur runtime. Tidak ditemukan impor otomatis untuk dokumen sample.
- Tidak jelas dari kode apakah upload lokal akan dipertahankan di lingkungan deployment multi-instance; desain penyimpanan file eksternal belum tampak.

### Cakupan pemeriksaan

Inventaris awal berisi 89 file di luar folder yang dikecualikan; `DOKUMENTASI.md` yang dibuat untuk tugas ini menjadi file ke-90. Kode aplikasi, schema, semua 15 migration SQL, route, controller, middleware, validator, helper, script, test, dokumentasi API, dan file konfigurasi diperiksa. Empat aset biner (3 gambar dan 1 spreadsheet) tidak dibaca sebagai kode; `.env` hanya diperiksa nama variabelnya. `node_modules`, `.git`, dan konten runtime `uploads/` dikecualikan sesuai ruang lingkup.
