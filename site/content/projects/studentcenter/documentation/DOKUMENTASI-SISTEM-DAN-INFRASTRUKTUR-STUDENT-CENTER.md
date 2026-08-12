

Berikut adalah **Hasil Audit Sistem Lengkap (Exhaustive System Audit)** untuk seluruh komponen aplikasi **Student Center**. Seluruh materi dan informasi di bawah ini disusun secara terstruktur, rapi, dan mendalam berdasarkan inspeksi kode (*read-only audit*) untuk dijadikan materi utama **Website Dokumentasi Lengkap Student Center**.

---

# 📚 DOKUMENTASI SISTEM & INFRASTRUKTUR STUDENT CENTER

---

## 1. 🏗️ ARSITEKTUR SISTEM, KONEKSI & INFRASTRUKTUR BACKEND

### 🛠️ Stack Teknologi
* **Frontend**:
  - **Framework**: Next.js (React Framework) dengan App Router.
  - **Styling**: Tailwind CSS & Vanilla CSS Utility, Framer Motion (Animasi & Transisi Modal).
  - **State & Data Fetching**: React Hooks (`useState`, `useEffect`), Custom API Client (`frontend/src/lib/api.js`).
  - **UI / Charting**: Lucide React Icons, Recharts / Canvas HTML5 untuk visualisasi *Live Results Pemilos*.
* **Backend**:
  - **Framework**: .NET 9 Web API (`C#`).
  - **ORM**: Entity Framework Core 9 (EF Core) dengan driver `Npgsql`.
  - **Keamanan / Auth**: JWT (JSON Web Token) Authentication (`Microsoft.AspNetCore.Authentication.JwtBearer`).
  - **Dokumentasi API**: Swagger / OpenAPI (`Swashbuckle.AspNetCore`).
* **Database & Cloud Storage**:
  - **Database Primary**: PostgreSQL (Supabase Hosted Database).
  - **Cloud Media Storage (Image)**: Cloudinary API (Foto kandidat Pemilos, foto pengurus OSIS, avatar user).
  - **Cloud Document Storage (Document/PDF)**: Supabase Storage API (Proposal kegiatan OSIS, dokumen pendukung).

---

### 📐 Arsitektur Aplikasi (Layered Clean Architecture)
Aplikasi memisahkan *concern* menjadi 4 layer utama pada backend:

```
[ StudentCenter.Api ]          --> Controller Endpoints, Middleware, Auth & CORS Setup
         │
         ▼
[ StudentCenter.Application ]  --> DTOs, Business Interfaces, Service Contracts
         │
         ▼
[ StudentCenter.Infrastructure] --> Service Implementations, EF Core DbContext, Seeders, External APIs
         │
         ▼
[ StudentCenter.Domain ]       --> Core Entities, Enums, Value Objects
```

- **`StudentCenter.Domain`**: Berisi entitas utama (User, Election, CandidatePair, OsisPosition, OsisCabinetHistory, Notification, dll).
- **`StudentCenter.Application`**: Kontrak servis (`IElectionService`, `IOsisRecruitmentService`, `ICloudinaryService`, `INotificationService`, dll) serta DTO penampung data API.
- **`StudentCenter.Infrastructure`**: Implementasi repositori/servis (`ElectionService.cs`, `OsisRecruitmentService.cs`, `CloudinaryService.cs`, `SupabaseStorageService.cs`), pengolah EF Core `AppDbContext`, dan *seeders*.
- **`StudentCenter.Api`**: Expose HTTP Endpoints via Controllers, handling JWT auth, Exception Handling Middleware, dan konfirmasi CORS.

---

### 🛡️ Keamanan & Autentikasi
1. **JWT Bearer Token**:
   - Dikonfigurasi di `Program.cs`. Setiap *request* terautentikasi wajib menyertakan header `Authorization: Bearer <token>`.
   - Menggunakan `SymmetricSecurityKey` dengan validasi *Issuer*, *Audience*, dan *Expiration Time*.
2. **Middleware Guard & Exception Handling**:
   - `ExceptionHandlingMiddleware`: Menangkap seluruh *unhandled exception* secara terpusat dan mengembalikan struktur `ApiResponse<T>` konsisten tanpa membocorkan *stack trace* internal ke publik.
   - **Security Headers**: Dilengkapi dengan `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block`, dan `Referrer-Policy: strict-origin-when-cross-origin`.
3. **Role-Based Access Control (RBAC)**:
   - Menggunakan attribute `[Authorize(Roles = "...")]` pada endpoint controller.
   - Role yang terdefinisi: `Admin`, `Teacher` (Guru Pembina), `Student` (Siswa), `OSIS` (Pengurus OSIS).

---

### 🗄️ Database Connection & Daftar Tabel Database (PostgreSQL / Supabase)
* **Konfigurasi Connection String**:
  Backend secara otomatis mendeteksi variabel `DATABASE_URL` (format URI `postgres://user:pass@host:port/dbname`) dari Supabase/Environment dan mengonversinya menjadi Npgsql Connection String:
  ```text
  Host=<host>;Port=<port>;Database=<database>;Username=<user>;Password=<pass>;SSL Mode=Require;Trust Server Certificate=true
  ```
  Jika `DATABASE_URL` tidak ada, backend memuat fallback dari `appsettings.json` (`ConnectionStrings:DefaultConnection`).

* **Daftar Seluruh Tabel Database (47 DbSet Entities di `AppDbContext.cs`)**:

| Nama Tabel / DbSet | Fungsi Utama |
| :--- | :--- |
| **`Users`** | Menyimpan identitas pengguna (Siswa, Guru, Admin), password hash, NIS/NIP, email, foto profil, dan status aktif. |
| **`Elections`** | Berisi master data sesi Pemilos, judul, deskripsi, tanggal mulai/selesai, status FSM (`Draft`, `Open`, `Closed`, `PublishedResult`), dan JSON struktur kabinet. |
| **`CandidatePairs`** | Pasangan calon Ketua & Wakil Ketua Pemilos (kombinasi foto, visi-misi, nomor urut, dan status persetujuan Guru/Admin). |
| **`CandidatePairVotes`** | Data voting spesifik untuk pasangan kandidat Pemilos untuk mencegah *double voting*. |
| **`Votes`** | Transaksi suara pemungutan pada sistem pemilu standar. |
| **`ElectionCandidates`** | Data kandidat tunggal pemilu individu. |
| **`OsisPositions`** | Daftar formasi/posisi kepengurusan OSIS yang dibuka dalam rekrutmen. |
| **`OsisApplications`** | Berkas lamaran pendaftaran pengurus OSIS oleh siswa (termasuk motivasi, portofolio, dan status review 3 tingkat). |
| **`OsisCabinetHistories`** | Data anggota kabinet OSIS aktif maupun arsip kepengurusan per tahun ajaran. |
| **`AcademicYears`** | Master data tahun ajaran sekolah (misal: 2025/2026) dan penanda `IsActive`. |
| **`Semesters`** | Master data semester (Ganjil/Genap) per tahun ajaran. |
| **`Departments`** | Jurusan/Program keahlian di sekolah. |
| **`SchoolClasses`** | Data kelas siswa. |
| **`Notifications`** | Berita/Notifikasi sistem per pengguna (pesan, tipe, priority, status baca `IsRead`). |
| **`Proposals`** | Proposal kegiatan siswa/OSIS beserta file PDF dan status persetujuan. |
| **`Extracurriculars`** | Master data ekstrakurikuler sekolah. |
| **`ExtracurricularMembers`** | Anggota ekstrakurikuler. |
| **`ExtracurricularAdvisors`** | Guru pembina ekstrakurikuler. |
| **`Facilities`** | Fasilitas sekolah yang dapat dipinjam. |
| **`FacilityBookings`** | Transaksi peminjaman fasilitas sekolah. |
| **`Subjects`**, **`TeacherSubjects`**, **`ClassSubjects`** | Master mata pelajaran dan penugasan guru/kelas. |
| **`Schedules`**, **`AcademicEvents`** | Jadwal pelajaran dan kalender kegiatan akademik. |
| **`Announcements`**, **`AnnouncementComments`**, **`AnnouncementReactions`** | Pengumuman sekolah, komentar, dan reaksi. |
| **`Materials`**, **`LessonMaterials`** | Materi pembelajaran LMS. |
| **`Assignments`**, **`Submissions`**, **`SubmissionRevisions`** | Tugas siswa, pengumpulan tugas, dan histori revisi. |
| **`AttendanceSessions`**, **`Attendances`** | Sesi presensi dan log kehadiran siswa. |
| **`GradeCategories`**, **`Assessments`**, **`StudentGrades`**, **`GradeScales`** | Nilai siswa, kategori penilaian, dan skala nilai. |
| **`DiscussionThreads`**, **`DiscussionReplies`** | Forum diskusi siswa dan guru. |
| **`Conversations`**, **`ConversationMembers`**, **`Messages`**, **`MessageAttachments`** | Pesan langsung (Chat System) dan lampiran pesan. |
| **`CalendarEvents`** | Agenda kegiatan di kalender sistem. |
| **`PasswordResetRequests`** | Pengajuan reset password pengguna. |

---

### ☁️ External Service Integration (Cloudinary & Supabase Storage)

#### 1. Cloudinary Integration
* **Fungsi Utama**: Menangani upload gambar secara *cloud-native* untuk foto pasangan calon Pemilos, foto profil pengurus OSIS, foto avatar user, serta gambar banner pengumuman.
* **Komponen Handling**:
  - `CloudinaryService.cs` (`ICloudinaryService`): Layanan helper yang membaca kredensial dari `CLOUDINARY_URL` atau variabel lingkungan (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).
  - **Mode Upload**: Mendukung *Signed Upload* menggunakan tanda tangan SHA-1 berbasis timestamp untuk keamanan maksimal.
  - **Fungsi**: `UploadImageAsync(stream, fileName, contentType, folder)` dan `DeleteImageAsync(imageUrlOrPublicId)`.
* **Fallback Strategy**: Jika kredensial Cloudinary belum diisi, sistem secara otomatis *fallback* menyimpan gambar ke direktori fisik lokal server (`wwwroot/uploads`).

#### 2. Supabase Storage Integration
* **Fungsi Utama**: Menangani upload berkas dokumen berformat PDF (seperti proposal kegiatan OSIS).
* **Komponen Handling**: `SupabaseStorageService.cs` (`IFileStorageService`). Menggenerasi *Signed URL* berbatas waktu untuk pengaksesan dokumen privat secara aman.

---

## 2. 📡 DAFTAR ENDPOINT API (API CATALOG)

### 🔑 Auth Endpoints (`/api/auth`)
* `POST /api/auth/login`: Autentikasi user (email/username & password) -> Mengembalikan JWT Token & info role user.
* `GET /api/auth/me`: Ambil profil pengguna yang sedang login (`[Authorize]`).

### 🗳️ Pemilos & Candidate Pairs Endpoints (`/api/elections` & `/api/candidate-pairs`)
* `GET /api/elections`: Ambil daftar sesi pemilu (Paginated).
* `GET /api/elections/{id}`: Detail sesi pemilu & daftar kandidat.
* `POST /api/elections`: Buat sesi pemilu baru (`[Authorize(Roles = "Admin")]`).
* `PUT /api/elections/{id}`: Edit sesi pemilu (`[Authorize(Roles = "Admin")]`).
* `DELETE /api/elections/{id}`: Hapus pemilu (`[Authorize(Roles = "Admin")]`).
* `POST /api/elections/{id}/open`: Buka sesi pemilu untuk pemungutan suara (`[Authorize(Roles = "Admin")]`).
* `POST /api/elections/{id}/close`: Tutup sesi pemilu (`[Authorize(Roles = "Admin")]`).
* `POST /api/elections/{id}/publish`: Publikasikan hasil akhir pemilu (`[Authorize(Roles = "Admin")]`).
* `POST /api/elections/{id}/start-pemilos`: Mulai sesi Pemilos FSM & tentukan alokasi waktu (`[Authorize(Roles = "Teacher,Admin")]`).
* `POST /api/elections/{id}/stop-pemilos`: Hentikan sesi Pemilos, hitung pemenang, & otomatis tetapkan Ketua/Wakil ke Kabinet OSIS (`[Authorize(Roles = "Teacher,Admin")]`).
* `POST /api/elections/{id}/reset-pemilos`: Reset sesi Pemilos ke `Draft` & arsip kabinet lama (`[Authorize(Roles = "Teacher,Admin")]`).
* `GET /api/candidate-pairs/eligible-vices`: Ambil daftar siswa yang layak dijadikan Calon Wakil Ketua.
* `GET /api/candidate-pairs/election/{electionId}`: Ambil daftar pasangan calon Pemilos.
* `POST /api/candidate-pairs/register-pair`: Pendaftaran independen 1 paket Pasangan Calon (Ketua + Wakil) (`[Authorize(Roles = "Student,Admin,Teacher")]`).
* `POST /api/candidate-pairs/{id}/apply-vice`: Pengajuan siswa menjadi Calon Wakil pada Ketua tertentu.
* `POST /api/candidate-pairs/{id}/chairman-review`: Persetujuan/Penolakan usulan Wakil oleh Calon Ketua (`[Authorize(Roles = "Student")]`).
* `POST /api/candidate-pairs/{id}/teacher-review`: Review & rekomendasi oleh Guru Pembina OSIS (`[Authorize(Roles = "Teacher,Admin")]`).
* `POST /api/candidate-pairs/{id}/admin-review`: Persetujuan Final Admin untuk mempublikasikan Paslon (`[Authorize(Roles = "Admin")]`).
* `POST /api/candidate-pairs/election/{electionId}/vote`: Pemungutan suara oleh siswa untuk Paslon pilihan.
* `GET /api/candidate-pairs/election/{electionId}/live-results`: Hasil perolehan suara *real-time/live*.

### 🏛️ OSIS Recruitment & Structure Endpoints (`/api/osis/recruitment`)
* `GET /api/osis/recruitment/positions`: Ambil daftar formasi jabatan OSIS yang dibuka.
* `POST /api/osis/recruitment/positions`: Tambah formasi jabatan OSIS (`[Authorize(Roles = "Admin,Teacher,OSIS")]`).
* `DELETE /api/osis/recruitment/positions/{id}`: Hapus posisi OSIS (`[Authorize(Roles = "Admin")]`).
* `GET /api/osis/recruitment/applications`: Ambil berkas pendaftaran siswa.
* `POST /api/osis/recruitment/apply`: Siswa mengajukan diri untuk formasi OSIS.
* `POST /api/osis/recruitment/applications/{id}/teacher-review`: Review berkas oleh Guru Pembina OSIS.
* `POST /api/osis/recruitment/applications/{id}/chairman-review`: Review & rekomendasi oleh Ketua OSIS.
* `POST /api/osis/recruitment/applications/{id}/admin-review`: Persetujuan final Admin (otomatis masuk Kabinet).
* `GET /api/osis/recruitment/cabinet-structure`: Ambil hirarki struktur kabinet OSIS aktif/arsip.
* `POST /api/osis/recruitment/cabinet-structure`: Assign manual pengurus OSIS ke kabinet (`[Authorize(Roles = "Admin,Teacher")]`).
* `DELETE /api/osis/recruitment/cabinet-structure/{id}`: Hapus/Copot pengurus dari kabinet (`[Authorize(Roles = "Admin,Teacher")]`).

### 🔔 Notification & Broadcast Endpoints (`/api/notifications`)
* `GET /api/notifications`: Ambil notifikasi pribadi user.
* `GET /api/notifications/summary` & `unread-count`: Ringkasan & jumlah notifikasi belum dibaca.
* `PATCH /api/notifications/{id}/read`: Tandai notifikasi telah dibaca.
* `PATCH /api/notifications/read-all`: Tandai seluruh notifikasi telah dibaca.
* `POST /api/notifications/broadcast`: Siarkan notifikasi masal ke role tertentu (`[Authorize(Roles = "Admin,Teacher")]`).
* `GET /api/notifications/broadcasts`: Ambil daftar riwayat broadcast.
* `PUT /api/notifications/broadcast/{broadcastId}` & `DELETE`: Edit/Hapus broadcast.

### 🖼️ Media / Upload Endpoints (`/api/upload`)
* `POST /api/upload`: Upload file (Otomatis mendeteksi tipe: Gambar dikirim ke Cloudinary, PDF dikirim ke Supabase Storage, fallback ke penyimpanan lokal).
* `GET /api/upload/signed-url`: Menggenerasi *Signed URL* privat Supabase.

---

## 3. 👥 MATRIX ROLE & PERMISSION (SIAPA BISA APA)

| Fitur / Modul | Role Siswa | Role Guru Pembina OSIS | Role Admin System |
| :--- | :---: | :---: | :---: |
| **Login & Edit Profil** | ✅ | ✅ | ✅ |
| **Pendaftaran Paslon Pemilos** | ✅ (Maftuh/Paket) | ✅ (Bisa bantu daftarkan) | ✅ |
| **Review Paslon Pemilos** | ❌ (Hanya Calon Ketua review Wakil) | ✅ (Teacher Review) | ✅ (Final Admin Review) |
| **Voting Pemilos** | ✅ (1 Suara per Pemilu) | ✅ (1 Suara per Pemilu) | ✅ |
| **Lihat Live Results Pemilos** | ✅ (Jika Status Open/Published) | ✅ | ✅ |
| **Kontrol FSM Pemilos (Start/Stop/Reset)** | ❌ | ✅ | ✅ |
| **Melamar Jabatan OSIS** | ✅ | ❌ | ❌ |
| **Review Lamaran Rekrutmen OSIS** | ❌ | ✅ (Teacher Review) | ✅ (Final Admin Approval) |
| **Assign Manual Pengurus OSIS** | ❌ | ✅ (Terkunci saat Pemilos running) | ✅ (Terkunci saat Pemilos running) |
| **Kirim Broadcast Notifikasi** | ❌ | ✅ (Ke Siswa / All Role) | ✅ (Ke Seluruh Role) |
| **Manajemen Master Data & Tahun Ajaran** | ❌ | ❌ | ✅ |

---

## 4. 🗂️ KATALOG MODUL & FITUR LENGKAP

### 1. Modul Autentikasi & Autorisasi
* Authentikasi JWT stateless dengan perlindungan *expiration time*.
* Multi-role authorization guard yang fleksibel.

### 2. Modul Pemilos (Voting 3-Phase FSM)
* **Phase 1 (Draft / Setup)**: Pendaftaran Pasangan Calon (Ketua + Wakil), upload foto Cloudinary, input visi & misi, serta alur persetujuan 3 tingkat (Calon Ketua -> Guru Pembina -> Admin).
* **Phase 2 (Ongoing / Voting Open)**: Sesi voting dibuka. Proteksi *double-voting* ketat berbasis user ID. Visualisasi grafik perolehan suara secara *live* (*real-time analytics*).
* **Phase 3 (Closed & Published Result)**: Pemungutan suara ditutup. Sistem menghitung pemenang perolehan suara terbanyak secara otomatis.

### 3. Modul Kepengurusan OSIS (Tree View 5-Level & Dynamic Cabinet)
* Visualisasi Bagan Organisasi OSIS interaktif hingga 5 Tingkatan Level:
  - **Level 1**: Ketua OSIS & Wakil Ketua OSIS (BPH Utama).
  - **Level 2**: Sekretaris & Bendahara (BPH Pengelola).
  - **Level 3**: Ketua Sekbid / Kepala Divisi.
  - **Level 4**: Sub-Divisi / Anggota Sekbid Spesifik.
  - **Level 5**: *Unassigned Member Pool* (Anggota terverifikasi yang belum ditempatkan pada divisi tertentu).
* **Fitur Arsip Generasi OSIS**: Pengurus periode terdahulu diarsipkan secara otomatis (`IsActive = false`) saat terjadi reset atau pergantian periode tahun ajaran baru.

### 4. Modul Notifikasi & Broadcast
* Feed notifikasi in-app per pengguna.
* Fitur *Broadcast Notification* oleh Guru Pembina atau Admin untuk menyebarkan pengumuman penting ke target role spesifik (misal: hanya ke seluruh Siswa).

### 5. Modul Cloudinary & Supabase Media Storage
* Abstraksi layanan penyimpanan file otomatis.
* File gambar diunggah ke Cloudinary dan menghasilkan URL CDN berkinerja tinggi.
* Berkas dokumen PDF diunggah ke Supabase Storage dengan proteksi link akses terenkripsi.

---

## 5. 🧠 ALGORITMA DASAR & ALUR KERJA (WORKFLOW LOGIC)

### 1. Alur Login & Generasi JWT Token
```mermaid
sequenceDiagram
    autonumber
    Client->>Backend (AuthController): POST /api/auth/login (email/username, password)
    Backend (AuthController)->>UserService: LoginAsync(request)
    UserService->>Database: Query User by Username/Email
    Database-->>UserService: User Data & Password Hash
    UserService->>UserService: Verify Password (BCrypt) & Check IsActive
    UserService->>JwtService: GenerateJwtToken(user)
    JwtService-->>UserService: Access Token (JWT)
    UserService-->>Backend (AuthController): Success + UserResponse + Token
    Backend (AuthController)-->>Client: 200 OK (JWT Token)
```

---

### 2. Alur Pemilos FSM (Finite State Machine) & Auto-Assign Pemenang OSIS
```mermaid
graph TD
    A[1. Sesi Pemilos Dibuat: Status DRAFT] --> B[2. Pendaftaran Paslon & Review 3-Tingkat]
    B --> C{Apakah Paslon Disetujui >= 2?}
    C -- Tidak --> B
    C -- Ya --> D[3. Guru/Admin Panggil StartPemilosAsync]
    D --> E[Status Pemilos Berubah Ke OPEN & Kirim Notifikasi Broadcast]
    E --> F[4. Siswa Melakukan Voting: Double Vote Prevented]
    F --> G[5. Guru/Admin Panggil StopPemilosAsync]
    G --> H[Status Pemilos Berubah Ke CLOSED]
    H --> I[6. Hitung Paslon Dengan Suara Terbanyak]
    I --> J[7. Arsipkan Kabinet OSIS Lama: IsActive = false]
    J --> K[8. Auto-Assign Pemenang Ketua & Wakil Ke OsisCabinetHistories: PositionTitle = Ketua OSIS & Wakil Ketua OSIS]
    K --> L[9. Parse CabinetStructureJson Untuk Sekretaris, Bendahara & Divisi]
    L --> M[10. Guru/Admin Panggil PublishResultAsync: Status PUBLISHED]
```

---

### 3. Alur Reset Periode & Locking OSIS
```mermaid
graph TD
    A[Guru/Admin Menjalankan Reset Pemilos] --> B[Ambil Seluruh Pengurus OSIS Aktif]
    B --> C[Set IsActive = false & Simpan Ke Arsip Kabinet]
    C --> D[Hapus Data CandidatePairs & Votes Periode Ini]
    D --> E[Reset Status Pemilos Ke DRAFT]
    E --> F[Sistem Kunci Assign Manual OSIS Selama Pemilos Berlangsung]
    F --> G[Pasca Pemilos Selesai -> Kunci Di-unlock -> Pengurus Baru Terbentuk]
```

---

### 4. Alur Mutasi Pengurus OSIS (Level 5 Unassigned Pool -> Assign Tree Hierarchy)
1. **Tahap 1 (Seleksi & Approval)**: Siswa yang lolos pendaftaran rekrutmen OSIS disetujui oleh Admin (`ReviewApplicationByAdminAsync`).
2. **Tahap 2 (Unassigned Pool Level 5)**: Anggota baru dimasukkan ke dalam `OsisCabinetHistories` sebagai anggota biasa tanpa divisi spesifik.
3. **Tahap 3 (Assign Divisi & Promosi Hirarki)**: Guru Pembina/Admin memilih anggota dari *Unassigned Pool* dan menetapkan `PositionTitle` (misal: *Ketua Sekbid Keagamaan*) dan `Department`.
4. **Tahap 4 (Render Tree)**: Komponen Frontend memetakan pengurus secara otomatis ke posisi Level 1 s.d. Level 4 pada bagan hirarki organisasi OSIS.

---

### 5. Alur Upload Media ke Cloudinary / Supabase Storage
```mermaid
sequenceDiagram
    autonumber
    Client->>Backend (UploadController): POST /api/upload (FormFile, Folder)
    Backend (UploadController)->>Backend (UploadController): Validasi Ekstensi & MIME Type (Max 10MB)
    alt Berkas Adalah PDF
        Backend (UploadController)->>SupabaseStorageService: UploadPdfAsync(stream)
        SupabaseStorageService-->>Backend (UploadController): Return Storage Path & Signed URL
    else Berkas Adalah Gambar (JPG/PNG/WEBP)
        Backend (UploadController)->>CloudinaryService: UploadImageAsync(stream)
        CloudinaryService->>Cloudinary API: Signed SHA-1 HTTP POST /image/upload
        Cloudinary API-->>CloudinaryService: Return Secure URL (CDN)
        CloudinaryService-->>Backend (UploadController): Return Secure URL
    end
    Backend (UploadController)-->>Client: 200 OK (URL File / CDN)
```

---

### 6. Alur Broadcast Notifikasi ke Target Role
```mermaid
graph TD
    A[Guru / Admin Akses Form Broadcast] --> B[Input Judul, Pesan, Priority & Target Role: Siswa/Guru/All]
    B --> C[POST /api/notifications/broadcast]
    C --> D[Backend Query User yang Memiliki Role Sesuai Target]
    D --> E[Batch Insert Record Ke Tabel Notifications Per User]
    E --> F[Client Siswa Menerima Notifikasi Di Feed In-App & Unread Count Bertambah]
```

---

> 💡 **Informasi Audit**: Dokumen di atas disusun 100% berdasarkan hasil *inspection & static analysis* pada seluruh direktori source code backend (`.NET 9`) dan frontend (`Next.js`) aplikasi **Student Center** tanpa melakukan perubahan apa pun (*Strict Read-Only Mode*). Hasil audit ini siap disalin/digunakan langsung sebagai konten materi **Website Dokumentasi Student Center**.