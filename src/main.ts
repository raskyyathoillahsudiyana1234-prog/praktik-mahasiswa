import './style.css';

// Union type untuk status mahasiswa (Tugas 02)
type StatusMahasiswa = 'aktif' | 'cuti' | 'lulus' | 'non-aktif';

// Interface data mahasiswa (Tugas 02)
interface Mahasiswa {
  nim: string;
  nama: string;
  jurusan: string;
  status: StatusMahasiswa;
}

// Fungsi generic sederhana untuk memfilter data array (Tugas 03)
function filterData<T>(items: T[], kriteria: (item: T) => boolean): T[] {
  return items.filter(kriteria);
}

// Data mahasiswa
const daftarMahasiswa: Mahasiswa[] = [
  { nim: '1247050009', nama: 'Rasky Athoillah Sudiyana Putra', jurusan: 'Teknik Informatika', status: 'aktif' },
  { nim: '1247050015', nama: 'Siti Aminah', jurusan: 'Teknik Informatika', status: 'cuti' },
  { nim: '1247050022', nama: 'Andi Pratama', jurusan: 'Sistem Informasi', status: 'aktif' },
  { nim: '1247050030', nama: 'Rina Marlina', jurusan: 'Teknik Informatika', status: 'lulus' },
];

// Pemanggilan fungsi generic
const mahasiswaAktif = filterData<Mahasiswa>(
  daftarMahasiswa,
  (mhs) => mhs.status === 'aktif'
);

// Mengambil nilai VITE_APP_NAME dari file .env (Tugas 04)
const appName: string = import.meta.env.VITE_APP_NAME || 'Portal Data Mahasiswa';

// Render tampilan ke halaman web
const app = document.querySelector<HTMLDivElement>('#app');
if (app) {
  app.innerHTML = `
    <div style="font-family: system-ui, sans-serif; max-width: 640px; margin: 2rem auto; text-align: left;">
      <h1>${appName}</h1>
      <h2>Daftar Mahasiswa Aktif (${mahasiswaAktif.length})</h2>
      <ul>
        ${mahasiswaAktif
          .map(
            (mhs) =>
              `<li><strong>${mhs.nama}</strong> (${mhs.nim}) — ${mhs.jurusan} [<em>${mhs.status}</em>]</li>`
          )
          .join('')}
      </ul>
    </div>
  `;
}