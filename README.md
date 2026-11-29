# Portal Data Mahasiswa

Aplikasi web sederhana berbasis **Vite + TypeScript** untuk mengelola dan memfilter data mahasiswa aktif menggunakan *Interface*, *Union Type*, *Generic Function*, dan *Environment Variables*.

## Fitur Utama
- **Type Safety**: Menggunakan `interface Mahasiswa` dan *union type* `StatusMahasiswa` (`aktif` | `cuti` | `lulus` | `non-aktif`).
- **Generic Filter**: Fungsi `filterData<T>()` untuk menyaring array data secara dinamis.
- **Environment Variable**: Mengambil nama aplikasi dari `VITE_APP_NAME` melalui `.env`.

## Cara Menjalankan Proyek
1. Install dependensi:
   ```bash
npm install
   ```
2. Salin template environment variable:
   ```bash
   cp .env.example .env
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Build untuk production:
   ```bash
   npm run build
   ```