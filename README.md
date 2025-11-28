# IVE Fanbase Web (Astro)

Fanmade website untuk membantu fans baru dan lama mengenal IVE dengan lebih terstruktur:
profil member, discography, dan perjalanan karier, dengan desain bergaya "liquid glass" dan fokus pada pengalaman membaca yang bersih.

> Catatan: Ini adalah proyek non-komersial dan tidak berafiliasi dengan Starship Entertainment maupun IVE.

---

## Tujuan Proyek

- Menyediakan pusat informasi yang rapi dan mudah dinavigasi tentang IVE.
- Membantu fans baru memahami:
  - Siapa IVE,
  - Siapa saja membernya,
  - Musik apa yang perlu didengar dulu.
- Menjadi "knowledge hub" yang relatif statis, sehingga tidak bergantung pada update harian.

## Fitur Utama (MVP)

### Halaman

- `Home`
  - Hero section dengan pengantar singkat dan tombol menuju halaman penting.
  - Highlight rilis terbaru.
  - Quick links ke Start Here, Members, dan Discography.

- `Start Here`
  - Penjelasan singkat tentang IVE.
  - Rekomendasi lagu dan penampilan untuk pemula.
  - Arahkan user ke halaman Members dan Discography.

- `Members`
  - Grid semua member.
  - Setiap card menampilkan foto, nama, role, dan link ke profil masing-masing.

- `Member Profile`
  - Halaman per member.
  - Biodata dasar.
  - Deskripsi singkat tentang peran dan keunikan member.
  - Rekomendasi klip dan fun facts yang kredibel.

- `Discography`
  - Daftar semua rilis (single, EP, album, Japanese release) dalam satu halaman.
  - Filter sederhana (misalnya: All / Korean / Japanese / Singles).
  - Link ke halaman detail tiap rilis dan link streaming.

- `Album Detail` (opsional tahap awal, tapi sudah direncanakan)
  - Cover, tracklist, tanggal rilis, dan deskripsi singkat.
  - Link ke MV dan platform streaming.

## Teknologi

- **Astro**: static site builder utama.
- **Bahasa**:
  - HTML untuk struktur.
  - CSS untuk styling (glassmorphism, layout responsif).
  - JavaScript seperlunya untuk interaksi (filter, navigasi, dsb).
- **Opsional**:
  - Tailwind CSS (jika ingin styling utility-first).
  - TypeScript (jika ingin type safety).
