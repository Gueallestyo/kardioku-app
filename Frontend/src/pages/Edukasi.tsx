import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  HeartPulse,
  PlaySquare,
  Search,
  Sparkles,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import kardiokuLogo from '@/assets/kardioku_logo.png';

interface EdukasiProps {
  onBackToLanding: () => void;
  onNavigateToAuth: () => void;
  onNavigateToTentang: () => void;
  onNavigateToPrivasi: () => void;
  onNavigateToSyarat: () => void;
}

type KategoriGlosarium = 'semua' | 'penyakit' | 'indikator' | 'faktor-risiko';

interface IstilahGlosarium {
  id: number;
  istilah: string;
  kategori: Exclude<KategoriGlosarium, 'semua'>;
  labelKategori: string;
  pengertian: string;
  sumber: string;
  linkSumber?: string;
  visualType?: 'jantung-pembuluh' | 'plak-arteri' | 'tensi-meter' | 'imt-tubuh';
}

interface HotspotAnatomi {
  id: string;
  nama: string;
  peran: string;
  penjelasan: string;
  catatanKlinis: string;
  cx: number;
  cy: number;
}

interface VideoEdukasiItem {
  id: string;
  youtubeId: string;
  judul: string;
  kanal: string;
  ringkasan: string;
  urlAsli: string;
}

const DATA_GLOSARIUM: IstilahGlosarium[] = [
  {
    id: 1,
    istilah: 'Penyakit Kardiovaskular',
    kategori: 'penyakit',
    labelKategori: 'A. Penyakit Kardiovaskular',
    pengertian:
      'Penyakit kardiovaskular adalah kelompok penyakit yang menyerang jantung dan pembuluh darah, seperti penyakit jantung koroner dan stroke. Gangguan ini dapat terjadi karena berbagai faktor, termasuk tekanan darah tinggi, kadar kolesterol tinggi, diabetes, merokok, dan kurang aktivitas fisik.',
    sumber:
      'Kementerian Kesehatan Republik Indonesia – Jantung dan Pembuluh Darah Saling Terhubung, Kenali Gangguannya',
    visualType: 'jantung-pembuluh',
  },
  {
    id: 2,
    istilah: 'Penyakit Jantung Koroner',
    kategori: 'penyakit',
    labelKategori: 'A. Penyakit Kardiovaskular',
    pengertian:
      'Penyakit jantung koroner merupakan gangguan pada pembuluh darah yang memasok darah ke otot jantung akibat penyempitan atau gangguan aliran darah.',
    sumber: 'Kementerian Kesehatan RI – Mengenal Faktor Risiko Penyakit Jantung Koroner',
    visualType: 'plak-arteri',
  },
  {
    id: 3,
    istilah: 'Aterosklerosis',
    kategori: 'penyakit',
    labelKategori: 'A. Penyakit Kardiovaskular',
    pengertian:
      'Aterosklerosis adalah kondisi penumpukan lemak, kolesterol, dan zat lainnya pada dinding pembuluh darah arteri. Penumpukan tersebut dapat menyebabkan pembuluh darah menyempit sehingga aliran darah menjadi terhambat.',
    sumber: 'Kementerian Kesehatan RI – Kapan Sebaiknya Periksa Kesehatan Jantung',
    visualType: 'plak-arteri',
  },
  {
    id: 4,
    istilah: 'Serangan Jantung',
    kategori: 'penyakit',
    labelKategori: 'A. Penyakit Kardiovaskular',
    pengertian:
      'Serangan jantung merupakan kondisi ketika aliran darah menuju bagian otot jantung mengalami gangguan atau terhenti sehingga otot jantung kekurangan oksigen dan dapat mengalami kerusakan.',
    sumber: 'Kementerian Kesehatan RI – Olahraga pada Penyakit Jantung Koroner',
    visualType: 'jantung-pembuluh',
  },
  {
    id: 5,
    istilah: 'Stroke',
    kategori: 'penyakit',
    labelKategori: 'A. Penyakit Kardiovaskular',
    pengertian:
      'Stroke merupakan gangguan pada otak akibat aliran darah yang terhambat atau pembuluh darah yang pecah sehingga dapat menyebabkan kerusakan jaringan otak.',
    sumber: 'Sutanto (2010), Cekal (Cegah dan Tangkal) Penyakit Modern',
    visualType: 'jantung-pembuluh',
  },
  {
    id: 6,
    istilah: 'Tekanan Darah',
    kategori: 'indikator',
    labelKategori: 'B. Indikator Pemeriksaan Kesehatan',
    pengertian:
      'Tekanan darah adalah tekanan yang diberikan oleh darah terhadap dinding pembuluh darah saat darah mengalir ke seluruh tubuh. Pengukuran tekanan darah terdiri dari dua angka, yaitu tekanan sistolik dan diastolik, yang biasanya dinyatakan dalam satuan mmHg.',
    sumber: 'Kementerian Kesehatan RI – Hipertensi (Tekanan Darah Tinggi)',
    visualType: 'tensi-meter',
  },
  {
    id: 7,
    istilah: 'Tekanan Sistolik',
    kategori: 'indikator',
    labelKategori: 'B. Indikator Pemeriksaan Kesehatan',
    pengertian:
      'Tekanan sistolik merupakan angka pertama atau angka atas pada hasil pengukuran tekanan darah. Angka ini menunjukkan tekanan pada pembuluh darah ketika jantung sedang berkontraksi untuk memompa darah.',
    sumber: 'Kementerian Kesehatan RI – Hipertensi (Tekanan Darah Tinggi)',
    visualType: 'tensi-meter',
  },
  {
    id: 8,
    istilah: 'Tekanan Diastolik',
    kategori: 'indikator',
    labelKategori: 'B. Indikator Pemeriksaan Kesehatan',
    pengertian:
      'Tekanan diastolik merupakan angka kedua atau angka bawah pada hasil pengukuran tekanan darah. Angka ini menunjukkan tekanan pada pembuluh darah ketika jantung sedang beristirahat di antara dua detakan.',
    sumber: 'Kementerian Kesehatan RI – Hipertensi (Tekanan Darah Tinggi)',
    visualType: 'tensi-meter',
  },
  {
    id: 9,
    istilah: 'Hipertensi',
    kategori: 'indikator',
    labelKategori: 'B. Indikator Pemeriksaan Kesehatan',
    pengertian:
      'Hipertensi adalah kondisi ketika tekanan darah berada pada tingkat tinggi secara menetap. Kondisi ini dapat meningkatkan beban kerja jantung serta berisiko menyebabkan gangguan pada jantung, pembuluh darah, dan organ lainnya.',
    sumber: 'Kementerian Kesehatan RI – Hipertensi (Tekanan Darah Tinggi)',
    visualType: 'tensi-meter',
  },
  {
    id: 10,
    istilah: 'Kolesterol',
    kategori: 'indikator',
    labelKategori: 'B. Indikator Pemeriksaan Kesehatan',
    pengertian:
      'Kolesterol merupakan zat lemak yang dibutuhkan tubuh untuk menjalankan berbagai fungsi. Namun, kadar kolesterol tertentu yang terlalu tinggi, terutama LDL, dapat meningkatkan risiko penumpukan plak pada pembuluh darah. HDL berperan membantu membawa kolesterol kembali ke hati.',
    sumber: 'Kementerian Kesehatan RI – Kapan Sebaiknya Periksa Kesehatan Jantung',
    visualType: 'plak-arteri',
  },
  {
    id: 11,
    istilah: 'Glukosa Darah',
    kategori: 'indikator',
    labelKategori: 'B. Indikator Pemeriksaan Kesehatan',
    pengertian:
      'Glukosa darah adalah kadar gula yang terdapat dalam darah dan menjadi salah satu sumber energi bagi tubuh. Kadar glukosa yang terlalu tinggi dan tidak terkendali dalam jangka panjang dapat merusak pembuluh darah serta meningkatkan risiko penyakit kardiovaskular.',
    sumber: 'Kementerian Kesehatan RI – Batasan Faktor Risiko Penyakit Tidak Menular',
  },
  {
    id: 12,
    istilah: 'Indeks Massa Tubuh (IMT)',
    kategori: 'indikator',
    labelKategori: 'B. Indikator Pemeriksaan Kesehatan',
    pengertian:
      'Indeks Massa Tubuh (IMT) adalah pengukuran yang digunakan untuk mengetahui kategori berat badan seseorang berdasarkan perbandingan berat badan dan tinggi badan. IMT dihitung dengan membagi berat badan dalam kilogram dengan kuadrat tinggi badan dalam meter.',
    sumber: 'Kementerian Kesehatan RI – Batasan Faktor Risiko Penyakit Tidak Menular',
    visualType: 'imt-tubuh',
  },
  {
    id: 13,
    istilah: 'Obesitas',
    kategori: 'indikator',
    labelKategori: 'B. Indikator Pemeriksaan Kesehatan',
    pengertian:
      'Obesitas merupakan kondisi penumpukan lemak tubuh secara berlebihan yang dapat berdampak buruk terhadap kesehatan. Obesitas dapat meningkatkan risiko tekanan darah tinggi, diabetes, dan penyakit jantung.',
    sumber: 'Kementerian Kesehatan RI – Mengenal Faktor Risiko Penyakit Jantung Koroner',
    visualType: 'imt-tubuh',
  },
  {
    id: 14,
    istilah: 'Faktor Risiko',
    kategori: 'faktor-risiko',
    labelKategori: 'C. Faktor Risiko dan Pencegahan',
    pengertian:
      'Faktor risiko adalah kondisi, kebiasaan, atau karakteristik seseorang yang dapat meningkatkan kemungkinan terjadinya suatu penyakit. Faktor risiko penyakit kardiovaskular dapat berasal dari kebiasaan hidup, kondisi kesehatan, usia, maupun riwayat penyakit dalam keluarga.',
    sumber:
      'Syafrawati, Nadya Vebrielna, dan Silvi Amelia. (2023). Penyakit Jantung Koroner: Bahaya, Penyebab dan Pencegahannya Edisi 2. Universitas Andalas Press.',
    linkSumber:
      'https://uapress.unand.ac.id/profil/sdm/item/452-buku-penyakit-jantung-koroner-bahaya-penyebab-dan-pencegahannya-edisi-2',
  },
  {
    id: 15,
    istilah: 'Faktor Risiko Gaya Hidup',
    kategori: 'faktor-risiko',
    labelKategori: 'C. Faktor Risiko dan Pencegahan',
    pengertian:
      'Faktor risiko gaya hidup merupakan kebiasaan yang dapat memengaruhi kesehatan jantung dan pembuluh darah, seperti merokok, kurang aktivitas fisik, pola makan tidak sehat, serta konsumsi alkohol berlebihan. Faktor-faktor tersebut dapat dikurangi melalui perubahan kebiasaan hidup.',
    sumber:
      'Nurrahmani, U. (2015). Stop! Gejala Penyakit Jantung Koroner, Kolesterol Tinggi, Diabetes Melitus, Hipertensi. Istana Media.',
    linkSumber:
      'https://batupusaka.bantenprov.go.id/koleksi/monograf/n-a/ODc2MDk-stop-gejala-penyakit-jantung-koroner-kolesterol-tinggi-diabetes-melitus-hipertensi?perpus=aHR0cHM6Ly9hZG1pbi1pbmxpc2xpdGUtdGFuZ2VyYW5na2FiLnBlcnB1c25hcy5nby5pZC9pbmxpc2xpdGUzLw',
  },
  {
    id: 16,
    istilah: 'Deteksi Dini',
    kategori: 'faktor-risiko',
    labelKategori: 'C. Faktor Risiko dan Pencegahan',
    pengertian:
      'Deteksi dini merupakan upaya untuk mengetahui kemungkinan adanya penyakit atau faktor risiko kesehatan sejak awal melalui pemeriksaan. Deteksi dini dapat membantu seseorang mengenali kondisi kesehatannya lebih awal sehingga dapat melakukan langkah pencegahan atau mendapatkan pemeriksaan medis lebih lanjut.',
    sumber:
      'Syafrawati, Nadya Vebrielna, dan Silvi Amelia. (2023). Penyakit Jantung Koroner: Bahaya, Penyebab dan Pencegahannya Edisi 2. Universitas Andalas Press.',
    linkSumber:
      'https://uapress.unand.ac.id/profil/sdm/item/452-buku-penyakit-jantung-koroner-bahaya-penyebab-dan-pencegahannya-edisi-2',
  },
];

const HOTSPOT_ANATOMI: HotspotAnatomi[] = [
  {
    id: 'jantung',
    nama: 'Jantung (Pompa Utama)',
    peran: 'Menggerakkan sirkulasi darah ke paru-paru dan seluruh tubuh',
    penjelasan:
      'Jantung memompa darah melalui kontraksi berirama. Saat bilik memompa darah keluar, tekanan pada pembuluh arteri mencapai puncaknya (tekanan sistolik), lalu menurun saat otot jantung relaksasi (tekanan diastolik).',
    catatanKlinis:
      'Tekanan darah tinggi yang berlangsung terus-menerus membuat otot jantung bekerja lebih keras.',
    cx: 150,
    cy: 148,
  },
  {
    id: 'aorta',
    nama: 'Aorta & Arteri Utama',
    peran: 'Menyalurkan darah kaya oksigen dari jantung ke seluruh tubuh',
    penjelasan:
      'Aorta adalah pembuluh arteri terbesar yang keluar langsung dari jantung dan bercabang ke berbagai organ. Elastisitas dinding arteri membantu meredam lonjakan tekanan setiap kali jantung berdenyut.',
    catatanKlinis:
      'Penumpukan plak (aterosklerosis) atau kekakuan dinding arteri dapat meningkatkan tekanan darah dan menghambat aliran.',
    cx: 158,
    cy: 112,
  },
  {
    id: 'koroner',
    nama: 'Pembuluh Darah Koroner',
    peran: 'Memasok darah dan oksigen langsung ke otot jantung itu sendiri',
    penjelasan:
      'Meski jantung penuh berisi darah di ruang-ruangnya, otot dinding jantung tetap membutuhkan suplai darah khusus melalui arteri koroner agar dapat terus berdenyut secara stabil.',
    catatanKlinis:
      'Penyempitan pada pembuluh darah koroner berkaitan erat dengan penyakit jantung koroner dan serangan jantung.',
    cx: 136,
    cy: 156,
  },
  {
    id: 'sirkulasi-atas',
    nama: 'Aliran Menuju Otak & Kepala',
    peran: 'Mengantarkan oksigen dan nutrisi ke jaringan otak',
    penjelasan:
      'Cabang pembuluh darah ke arah atas membawa aliran darah menuju kepala dan otak. Gangguan aliran atau pecahnya pembuluh darah di area ini berhubungan dengan risiko stroke.',
    catatanKlinis:
      'Pengendalian tekanan darah sangat penting untuk melindungi pembuluh darah otak.',
    cx: 150,
    cy: 64,
  },
  {
    id: 'sirkulasi-bawah',
    nama: 'Sirkulasi Sistemik & Vena Balik',
    peran: 'Mengedarkan darah ke tubuh bagian bawah dan mengembalikannya ke jantung',
    penjelasan:
      'Pembuluh arteri mengantarkan darah ke jaringan tubuh, sementara pembuluh vena membawa darah kembali ke jantung untuk dialirkan kembali melalui siklus sirkulasi.',
    catatanKlinis:
      'Aktivitas fisik teratur membantu kelancaran sirkulasi dan menjaga kesehatan pembuluh darah.',
    cx: 150,
    cy: 235,
  },
];

const VIDEO_EDUKASI: VideoEdukasiItem[] = [
  {
    id: 'vid-1',
    youtubeId: 'urtUYCdrR1Q',
    judul: 'ILM PTM Ayo Cegah Hipertensi 60 detik',
    kanal: 'Ayo Sehat Kementerian Kesehatan RI',
    ringkasan:
      'Pesan edukasi singkat mengenai pentingnya pencegahan hipertensi sejak dini dalam keseharian.',
    urlAsli: 'https://www.youtube.com/watch?v=urtUYCdrR1Q',
  },
  {
    id: 'vid-2',
    youtubeId: 'KaqFH1axrws',
    judul: 'Kemencast Goes To Hai Fest: Jangan Tunggu Serangan! Kenali Risiko dan Bahaya Penyakit Jantung',
    kanal: 'Kementerian Kesehatan RI',
    ringkasan:
      'Pembahasan mengenai pengenalan faktor risiko dan pentingnya kewaspadaan terhadap penyakit jantung.',
    urlAsli: 'https://www.youtube.com/watch?v=KaqFH1axrws',
  },
  {
    id: 'vid-3',
    youtubeId: 'ZW6RoS7BPZ0',
    judul: 'Heart Organ - Part 1 Anatomy of the Heart',
    kanal: 'Mood Edukasi (YouTube)',
    ringkasan:
      'Pengenalan dasar struktur dan fungsi bagian-bagian anatomi organ jantung.',
    urlAsli: 'https://www.youtube.com/watch?v=ZW6RoS7BPZ0',
  },
];

function IlustrasiIstilah({ type }: { type?: IstilahGlosarium['visualType'] }) {
  if (!type) return null;

  if (type === 'plak-arteri') {
    return (
      <div className="mt-3 p-3 rounded-2xl bg-secondary/40 border border-border/60 flex items-center gap-3">
        <svg viewBox="0 0 120 52" className="w-24 h-11 shrink-0" aria-label="Ilustrasi penyempitan pembuluh darah">
          <rect x="4" y="8" width="112" height="36" rx="18" fill="currentColor" className="text-rose-500/15" />
          <path d="M4 12 H116" stroke="currentColor" strokeWidth="4" className="text-rose-600" />
          <path d="M4 40 H116" stroke="currentColor" strokeWidth="4" className="text-rose-600" />
          <ellipse cx="60" cy="14" rx="22" ry="7" fill="#f59e0b" opacity="0.85" />
          <ellipse cx="60" cy="38" rx="22" ry="7" fill="#f59e0b" opacity="0.85" />
          <path d="M14 26 H104" stroke="#0c82a3" strokeWidth="2.5" strokeDasharray="5 4" />
        </svg>
        <div className="text-[11px] text-muted-foreground leading-snug">
          <span className="font-semibold text-foreground block">Ilustrasi Aliran & Dinding Pembuluh</span>
          Penumpukan plak mempersempit jalur aliran darah di dalam arteri.
        </div>
      </div>
    );
  }

  if (type === 'tensi-meter') {
    return (
      <div className="mt-3 p-3 rounded-2xl bg-secondary/40 border border-border/60 flex items-center gap-3">
        <svg viewBox="0 0 120 52" className="w-24 h-11 shrink-0" aria-label="Ilustrasi pembacaan tekanan darah">
          <rect x="8" y="10" width="104" height="32" rx="10" fill="currentColor" className="text-primary/10" />
          <text x="18" y="25" fontSize="9" fontWeight="700" fill="#0c82a3">SISTOLIK</text>
          <text x="18" y="36" fontSize="11" fontWeight="800" fill="currentColor">120 mmHg</text>
          <text x="66" y="25" fontSize="9" fontWeight="700" fill="#ff4b6a">DIASTOLIK</text>
          <text x="66" y="36" fontSize="11" fontWeight="800" fill="currentColor">80 mmHg</text>
        </svg>
        <div className="text-[11px] text-muted-foreground leading-snug">
          <span className="font-semibold text-foreground block">Ilustrasi Dua Angka Tensi</span>
          Angka atas (sistolik) saat memompa, angka bawah (diastolik) saat beristirahat.
        </div>
      </div>
    );
  }

  if (type === 'imt-tubuh') {
    return (
      <div className="mt-3 p-3 rounded-2xl bg-secondary/40 border border-border/60 flex items-center gap-3">
        <svg viewBox="0 0 120 52" className="w-24 h-11 shrink-0" aria-label="Ilustrasi spektrum indeks massa tubuh">
          <rect x="8" y="20" width="26" height="12" rx="4" fill="#22c55e" opacity="0.85" />
          <rect x="36" y="20" width="26" height="12" rx="4" fill="#0c82a3" opacity="0.85" />
          <rect x="64" y="20" width="24" height="12" rx="4" fill="#f59e0b" opacity="0.85" />
          <rect x="90" y="20" width="22" height="12" rx="4" fill="#ef4444" opacity="0.85" />
          <text x="8" y="44" fontSize="7.5" fill="currentColor">Berat Badan & Tinggi (kg/m²)</text>
        </svg>
        <div className="text-[11px] text-muted-foreground leading-snug">
          <span className="font-semibold text-foreground block">Ilustrasi Proporsi BB & TB</span>
          Dihitung dari berat badan (kg) dibagi kuadrat tinggi badan (m).
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3 p-3 rounded-2xl bg-secondary/40 border border-border/60 flex items-center gap-3">
      <svg viewBox="0 0 120 52" className="w-24 h-11 shrink-0" aria-label="Ilustrasi jantung dan pembuluh darah">
        <path
          d="M36 42 C20 31 14 20 21 13 C26 8 33 10 36 16 C39 10 46 8 51 13 C58 20 52 31 36 42 Z"
          fill="#ff4b6a"
          opacity="0.9"
        />
        <path d="M64 26 H110" stroke="#0c82a3" strokeWidth="3" strokeLinecap="round" />
        <circle cx="87" cy="26" r="4" fill="#0c82a3" />
      </svg>
      <div className="text-[11px] text-muted-foreground leading-snug">
        <span className="font-semibold text-foreground block">Ilustrasi Sistem Kardiovaskular</span>
        Keterkaitan antara pompa jantung dan jaringan pembuluh darah.
      </div>
    </div>
  );
}

export default function Edukasi({
  onBackToLanding,
  onNavigateToAuth,
  onNavigateToTentang,
  onNavigateToPrivasi,
  onNavigateToSyarat,
}: EdukasiProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [kategoriAktif, setKategoriAktif] = useState<KategoriGlosarium>('semua');
  const [kataKunci, setKataKunci] = useState('');
  const [hotspotAktifId, setHotspotAktifId] = useState<string>('jantung');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState({ page: 'edukasi' }, '', '');

    const handlePopState = () => {
      onBackToLanding();
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [onBackToLanding]);

  const handleNavigate = (cb?: () => void) => {
    setMobileMenuOpen(false);
    if (cb) cb();
  };

  const hasilGlosarium = useMemo(() => {
    const query = kataKunci.trim().toLowerCase();
    return DATA_GLOSARIUM.filter((item) => {
      const cocokKategori = kategoriAktif === 'semua' || item.kategori === kategoriAktif;
      if (!cocokKategori) return false;
      if (!query) return true;
      return (
        item.istilah.toLowerCase().includes(query) ||
        item.pengertian.toLowerCase().includes(query) ||
        item.sumber.toLowerCase().includes(query)
      );
    });
  }, [kategoriAktif, kataKunci]);

  const hotspotTerpilih = useMemo(
    () => HOTSPOT_ANATOMI.find((item) => item.id === hotspotAktifId) || HOTSPOT_ANATOMI[0],
    [hotspotAktifId]
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-primary/20">
      {/* 1. STICKY NAVBAR UTAMA */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/90 border-b border-border/40 transition-all">
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between px-4 sm:px-6 py-3">
          <div
            className="flex items-center cursor-pointer py-1"
            onClick={() => handleNavigate(onBackToLanding)}
          >
            <img
              src={kardiokuLogo}
              alt="Kardioku Logo"
              className="w-24 sm:w-28 h-auto drop-shadow object-contain"
            />
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-sm font-bold text-primary transition-colors hidden md:inline-block"
            >
              Edukasi
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(onNavigateToTentang)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block"
            >
              Tentang
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(onNavigateToPrivasi)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block"
            >
              Kebijakan Privasi
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(onNavigateToSyarat)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block"
            >
              Syarat & Ketentuan
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleNavigate(onNavigateToAuth)}
                className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 shadow-sm transition-all"
              >
                MULAI
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu Navigasi"
              className="p-2 rounded-xl border border-border/70 bg-card text-foreground hover:bg-secondary/60 transition-colors md:hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu Navigasi Responsif (Mobile) */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md px-4 py-3 space-y-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold bg-primary/10 text-primary transition-colors"
            >
              Edukasi
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(onNavigateToTentang)}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-secondary/70 transition-colors"
            >
              Tentang
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(onNavigateToPrivasi)}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-secondary/70 transition-colors"
            >
              Kebijakan Privasi
            </button>
            <button
              type="button"
              onClick={() => handleNavigate(onNavigateToSyarat)}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-secondary/70 transition-colors"
            >
              Syarat & Ketentuan
            </button>
          </div>
        )}
      </header>

      {/* 2. MAIN CONTENT - EDUKASI */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 md:py-16 space-y-20">
        {/* Header Edukasi */}
        <section className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-primary font-bold text-xs tracking-wider uppercase">
            <BookOpen className="w-4 h-4" />
            PUSAT EDUKASI KARDIOVASKULAR
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
            Pahami istilah jantung, <span className="text-primary">anatomi sirkulasi</span>, dan pencegahannya.
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Kumpulan glosarium 16 istilah kardiovaskular, peta titik interaktif jantung & pembuluh darah, serta video edukasi pilihan untuk membantu Anda membaca kondisi kesehatan dengan lebih jelas.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#glosarium"
              className="px-4 py-2 rounded-xl bg-primary/10 text-primary text-xs font-bold hover:bg-primary/15 transition-colors"
            >
              Glosarium (16 Istilah)
            </a>
            <a
              href="#anatomi-interaktif"
              className="px-4 py-2 rounded-xl bg-secondary text-foreground text-xs font-bold hover:bg-secondary/80 transition-colors"
            >
              Anatomi Jantung & Pembuluh Darah
            </a>
            <a
              href="#video-edukasi"
              className="px-4 py-2 rounded-xl bg-secondary text-foreground text-xs font-bold hover:bg-secondary/80 transition-colors"
            >
              Video Edukasi YouTube
            </a>
          </div>
        </section>

        {/* BAGIAN A: GLOSARIUM 16 ISTILAH */}
        <section id="glosarium" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-primary tracking-widest uppercase">
                GLOSARIUM KARDIOVASKULAR
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Kamus Istilah & Pengertian ({hasilGlosarium.length} Ditampilkan)
              </h2>
            </div>

            {/* Pencarian Istilah */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Cari istilah (misal: sistolik, plak)..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Filter Kategori */}
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'semua', label: 'Semua (16)' },
              { key: 'penyakit', label: 'A. Penyakit Kardiovaskular (5)' },
              { key: 'indikator', label: 'B. Indikator Pemeriksaan (8)' },
              { key: 'faktor-risiko', label: 'C. Faktor Risiko & Pencegahan (3)' },
            ].map((tab) => {
              const aktif = kategoriAktif === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setKategoriAktif(tab.key as KategoriGlosarium)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                    aktif
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-card text-muted-foreground border-border hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Daftar Kartu Glosarium */}
          {hasilGlosarium.length === 0 ? (
            <div className="bg-card border border-border rounded-3xl p-8 text-center space-y-2">
              <p className="font-bold text-sm">Istilah tidak ditemukan</p>
              <p className="text-xs text-muted-foreground">
                Coba kata kunci lain atau pilih tab kategori yang berbeda.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hasilGlosarium.map((item) => (
                <article
                  key={item.id}
                  className="bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4 hover:border-primary/40 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                        {item.labelKategori}
                      </span>
                      <span className="text-[11px] font-semibold text-muted-foreground">
                        #{item.id}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground">{item.istilah}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.pengertian}
                    </p>
                    <IlustrasiIstilah type={item.visualType} />
                  </div>

                  <div className="pt-3 border-t border-border/60 text-xs text-muted-foreground space-y-1">
                    <p>
                      <span className="font-semibold text-foreground">Sumber:</span> {item.sumber}
                    </p>
                    {item.linkSumber && (
                      <a
                        href={item.linkSumber}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary font-semibold hover:underline pt-0.5"
                      >
                        Lihat referensi buku
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* BAGIAN B: ANATOMI JANTUNG & PEMBULUH DARAH INTERAKTIF */}
        <section id="anatomi-interaktif" className="space-y-6 scroll-mt-24">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-xs font-bold text-primary tracking-widest uppercase flex items-center gap-1.5">
              <HeartPulse className="w-4 h-4" />
              EKSPLORASI ANATOMI INTERAKTIF
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Titik Utama Jantung & Sistem Pembuluh Darah
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Klik titik penanda pada ilustrasi atau pilih bagian di bawah untuk melihat peran tiap komponen dalam sirkulasi darah dan tekanan darah.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
            {/* Ilustrasi SVG Interaktif */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center bg-secondary/30 rounded-2xl p-4 border border-border/50">
              <svg
                viewBox="0 0 300 280"
                className="w-full max-w-[300px] h-auto select-none"
                role="img"
                aria-label="Ilustrasi anatomi jantung dan pembuluh darah interaktif"
              >
                {/* Garis siluet tubuh & sirkulasi pembuluh darah */}
                <path
                  d="M150 24 C172 24 186 40 186 60 C186 76 177 88 166 94 L218 116 C230 122 236 135 234 150 L224 256 L174 256 L168 186 L132 186 L126 256 L76 256 L66 150 C64 135 70 122 82 116 L134 94 C123 88 114 76 114 60 C114 40 128 24 150 24 Z"
                  fill="currentColor"
                  className="text-muted/45"
                />

                {/* Jalur arteri utama (merah/rose) & vena (teal) */}
                <path
                  d="M150 64 L150 112 L150 235"
                  stroke="#ef4444"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.75"
                />
                <path
                  d="M150 112 C182 112 198 135 198 170 L198 235"
                  stroke="#ef4444"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.6"
                />
                <path
                  d="M158 148 C184 152 192 178 190 235"
                  stroke="#0c82a3"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.7"
                />
                <path
                  d="M142 148 C114 152 108 178 110 235"
                  stroke="#0c82a3"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.7"
                />

                {/* Bentuk jantung */}
                <path
                  d="M150 174 C124 156 116 136 127 124 C135 115 145 119 150 128 C155 119 165 115 173 124 C184 136 176 156 150 174 Z"
                  fill="#ff4b6a"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                />

                {/* Titik Hotspot yang bisa diklik */}
                {HOTSPOT_ANATOMI.map((spot) => {
                  const terpilih = spot.id === hotspotAktifId;
                  return (
                    <g
                      key={spot.id}
                      onClick={() => setHotspotAktifId(spot.id)}
                      className="cursor-pointer"
                    >
                      {terpilih && (
                        <circle
                          cx={spot.cx}
                          cy={spot.cy}
                          r="15"
                          fill="#0c82a3"
                          opacity="0.25"
                        />
                      )}
                      <circle
                        cx={spot.cx}
                        cy={spot.cy}
                        r={terpilih ? '9.5' : '7.5'}
                        fill={terpilih ? '#0b5c73' : '#0c82a3'}
                        stroke="#ffffff"
                        strokeWidth="2.5"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Tombol cepat pemilihan titik */}
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {HOTSPOT_ANATOMI.map((spot, idx) => {
                  const terpilih = spot.id === hotspotAktifId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setHotspotAktifId(spot.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        terpilih
                          ? 'bg-primary text-primary-foreground shadow-sm'
                          : 'bg-background border border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {idx + 1}. {spot.nama.split(' (')[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Panel Penjelasan Bagian Terpilih */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                DETAIL KOMPONEN TERPILIH
              </div>
              <h3 className="text-2xl font-extrabold text-foreground">{hotspotTerpilih.nama}</h3>
              <p className="text-xs font-semibold text-primary bg-primary/10 px-3.5 py-2 rounded-xl inline-block">
                Fungsi utama: {hotspotTerpilih.peran}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {hotspotTerpilih.penjelasan}
              </p>
              <div className="p-4 rounded-2xl bg-secondary/50 border border-border text-xs text-muted-foreground leading-relaxed">
                <span className="font-bold text-foreground block mb-1">
                  Kaitan dengan Risiko Kardiovaskular
                </span>
                {hotspotTerpilih.catatanKlinis}
              </div>
            </div>
          </div>
        </section>

        {/* BAGIAN C: VIDEO EDUKASI YOUTUBE + KREDIT */}
        <section id="video-edukasi" className="space-y-6 scroll-mt-24">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-xs font-bold text-primary tracking-widest uppercase flex items-center gap-1.5">
              <PlaySquare className="w-4 h-4" />
              VIDEO EDUKASI TAMBAHAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Tayangan Edukasi Kesehatan Jantung & Sirkulasi
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Video bersumber dari kanal resmi YouTube dengan pencantuman kredit pemilik konten secara penuh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEO_EDUKASI.map((vid) => (
              <div
                key={vid.id}
                className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div className="aspect-video w-full bg-muted">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${vid.youtubeId}`}
                    title={vid.judul}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-foreground leading-snug">
                      {vid.judul}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {vid.ringkasan}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-border/60 text-[11px] text-muted-foreground space-y-1">
                    <p>
                      <span className="font-semibold text-foreground">Kredit Kanal:</span> {vid.kanal}
                    </p>
                    <a
                      href={vid.urlAsli}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary font-semibold hover:underline"
                    >
                      Tonton di YouTube
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA ke Pemeriksaan Instan */}
          <div className="bg-card border border-border/80 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <Activity className="w-4 h-4" />
                SIAP CEK KONDISI ANDA?
              </div>
              <p className="text-sm font-bold text-foreground">
                Gunakan pemahaman istilah dan tekanan darah Anda pada pemeriksaan instan Kardioku.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleNavigate(onBackToLanding)}
              className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-all shrink-0"
            >
              Ke Pemeriksaan Instan
            </button>
          </div>
        </section>
      </main>

      {/* 3. FOOTER */}
      <footer className="bg-[#0b5c73] text-white py-10 sm:py-12 px-4 sm:px-6 mt-12 sm:mt-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/20">
          <div
            className="flex items-center cursor-pointer py-1"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img
              src={kardiokuLogo}
              alt="Kardioku Logo"
              className="w-24 sm:w-28 h-auto object-contain"
            />
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-white/90 w-full md:w-auto">
            <span
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer hover:underline"
            >
              Edukasi
            </span>
            <span onClick={() => handleNavigate(onNavigateToTentang)} className="cursor-pointer hover:underline">
              Tentang
            </span>
            <span onClick={() => handleNavigate(onNavigateToPrivasi)} className="cursor-pointer hover:underline">
              Kebijakan Privasi
            </span>
            <span onClick={() => handleNavigate(onNavigateToSyarat)} className="cursor-pointer hover:underline">
              Syarat & Ketentuan
            </span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/80">
          <p>© 2026 kardioku.</p>
        </div>
      </footer>
    </div>
  );
}