import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import kardiokuLogo from '@/assets/kardioku_logo.png';

interface SyaratKetentuanProps {
  onBackToLanding: () => void;
  onNavigateToAuth: () => void;
  onNavigateToTentang: () => void;
  onNavigateToPrivasi: () => void;
  onNavigateToEdukasi?: () => void;
}

export default function SyaratKetentuan({
  onBackToLanding,
  onNavigateToAuth,
  onNavigateToTentang,
  onNavigateToPrivasi,
  onNavigateToEdukasi,
}: SyaratKetentuanProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState({ page: 'syarat' }, '', '');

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

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-primary/20">
      {/* 1. STICKY NAVBAR UTAMA (Seragam dengan Landing Page, Tentang & Privasi) */}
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
            {onNavigateToEdukasi && (
              <button
                type="button"
                onClick={() => handleNavigate(onNavigateToEdukasi)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block"
              >
                Edukasi
              </button>
            )}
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
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-sm font-bold text-primary transition-colors hidden md:inline-block"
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
            {onNavigateToEdukasi && (
              <button
                type="button"
                onClick={() => handleNavigate(onNavigateToEdukasi)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-secondary/70 transition-colors"
              >
                Edukasi
              </button>
            )}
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
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold bg-primary/10 text-primary transition-colors"
            >
              Syarat & Ketentuan
            </button>
          </div>
        )}
      </header>

      {/* 2. MAIN CONTENT - SYARAT & KETENTUAN */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 md:py-16">
        {/* Header Halaman */}
        <div className="space-y-3 max-w-3xl mb-12">
          <div className="inline-block text-primary font-bold text-xs tracking-wider uppercase">
            SYARAT & KETENTUAN
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
            Kardioku adalah alat pemantauan & edukasi, bukan pengganti dokter.
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Dokumen ini mengatur cara menggunakan layanan. Dengan mengakses layanan, Anda menyetujui syarat dasar berikut.
          </p>
          <p className="text-[11px] font-semibold tracking-wider uppercase text-muted-foreground/80 pt-1">
            PEMBARUAN TERAKHIR: NOVEMBER 2026
          </p>
        </div>

        {/* Grid Konten Utama + Ringkasan Singkat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Kiri: Disclaimer + 15 Poin Ketentuan */}
          <div className="lg:col-span-8 bg-card border border-border rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 text-sm leading-relaxed">
            {/* Kotak Disclaimer Penting */}
            <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Disclaimer penting
              </div>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                Informasi, estimasi risiko, dan analisis pada Kardioku bersifat edukatif dan pemantauan mandiri. Layanan ini bukan diagnosis medis, resep obat, atau layanan darurat. Jika mengalami gejala darurat seperti nyeri dada hebat atau sesak napas, segera cari pertolongan medis terdekat.
              </p>
            </div>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">1. Tentang layanan</h2>
              <p className="text-muted-foreground">
                Kardioku adalah aplikasi web yang menyediakan fitur pemeriksaan risiko kardiovaskular mandiri, pencatatan riwayat, serta edukasi kesehatan jantung yang mudah dipahami.
              </p>
              <p className="text-muted-foreground">
                Fitur, model analitik, dan materi edukasi dapat diperbarui atau disesuaikan seiring pengembangan sistem. Hasil estimasi sangat bergantung pada keakuratan data yang dimasukkan oleh pengguna.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">2. Akses gratis untuk pengguna</h2>
              <p className="text-muted-foreground">
                Fitur dasar pemantauan mandiri di Kardioku dirancang gratis untuk pengguna. Kami tidak memungut biaya tersembunyi untuk mengakses fitur utama yang disediakan.
              </p>
              <p className="text-muted-foreground">
                Ketersediaan fitur tertentu dapat bergantung pada koneksi internet, status server API, atau kelengkapan data profil yang Anda isi.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">3. Akun dan penggunaan tamu</h2>
              <p className="text-muted-foreground">
                Anda dapat mencoba pemeriksaan instan atau membuat akun untuk menyimpan riwayat pemeriksaan. Anda bertanggung jawab menjaga kerahasiaan kredensial akun dan ketepatan informasi yang Anda inputkan.
              </p>
              <p className="text-muted-foreground">
                Untuk penggunaan tanpa akun, data sesi mungkin hanya tersimpan sementara di browser atau perangkat Anda. Jika riwayat browser dibersihkan, data tersebut berpotensi hilang.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">4. Pengguna muda</h2>
              <p className="text-muted-foreground">
                Layanan ini dapat digunakan oleh remaja atau pengguna di bawah usia dewasa dengan pendampingan dan sepengetahuan orang tua atau wali. Orang tua atau wali dapat menghubungi kami terkait pengelolaan atau penghapusan data anak.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">5. Penggunaan yang diperbolehkan</h2>
              <p className="text-muted-foreground">
                Anda boleh menggunakan layanan ini untuk keperluan pribadi, pemantauan kesehatan mandiri, dan pembelajaran non-komersial sesuai fungsi yang disediakan oleh Kardioku.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">6. Penggunaan yang dilarang</h2>
              <p className="text-muted-foreground">Anda tidak boleh menggunakan layanan untuk:</p>
              <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                <li>Mengganggu, meretas, atau membebani infrastruktur dan API layanan secara tidak wajar.</li>
                <li>Menyalahgunakan sistem untuk akses tidak sah atau manipulasi data pengguna lain.</li>
                <li>Melakukan aktivitas yang melanggar hukum atau regulasi yang berlaku di Indonesia.</li>
                <li>Menyebarkan konten berbahaya, menipu, atau menyesatkan melalui layanan.</li>
                <li>Menyalin atau mendistribusikan ulang aset/kode secara ilegal di luar izin yang diberikan.</li>
              </ul>
              <p className="text-muted-foreground pt-1">
                Pelanggaran dapat mengakibatkan pembatasan akses, penangguhan akun, atau pemblokiran layanan.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">7. Bantuan edukasi dan batasan keputusan</h2>
              <p className="text-muted-foreground">
                Hasil atau rekomendasi yang tampil pada aplikasi merupakan estimasi berbasis data input dan model analitik. Angka atau klasifikasi risiko tidak dapat dijadikan satu-satunya dasar tindakan medis.
              </p>
              <p className="text-muted-foreground">
                Setiap keputusan klinis, pengobatan, atau perubahan terapi medis tetap harus dikonsultasikan langsung dengan dokter atau tenaga kesehatan profesional.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">8. Kemitraan dan independensi</h2>
              <p className="text-muted-foreground">
                Kardioku menjaga independensi penilaian berbasis parameter data yang dimasukkan pengguna. Adanya dukungan teknis, riset, atau kemitraan tidak mengubah tujuan utama kami sebagai alat bantu pemantauan dan edukasi.
              </p>
              <p className="text-muted-foreground">
                Kami tidak menjamin bahwa seluruh pihak atau tautan eksternal yang mungkin dirujuk berada di bawah kendali langsung Kardioku.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">9. Data dan privasi</h2>
              <p className="text-muted-foreground">
                Penggunaan data pribadi dan data pemeriksaan diatur dalam Kebijakan Privasi Kardioku. Dengan menggunakan layanan, Anda menyetujui pemrosesan data sesuai kebijakan tersebut untuk mendukung fitur aplikasi dan keamanan sistem.
              </p>
              <p className="text-muted-foreground">
                Harap berhati-hati saat memasukkan informasi kesehatan dan pastikan data yang Anda catat akurat untuk keperluan pemantauan pribadi Anda.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">10. Hak kekayaan intelektual</h2>
              <p className="text-muted-foreground">
                Seluruh merek, logo, antarmuka, susunan konten, dan perangkat lunak yang dikembangkan untuk Kardioku dilindungi hak kekayaan intelektual. Anda diberikan hak terbatas untuk mengakses dan menggunakan layanan sesuai ketentuan ini.
              </p>
              <p className="text-muted-foreground">
                Catatan dan riwayat kesehatan yang Anda masukkan tetap menjadi milik/tanggung jawab data Anda sesuai ketentuan yang berlaku.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">11. Perubahan layanan</h2>
              <p className="text-muted-foreground">
                Kami dapat menambah, mengubah, atau menghentikan sebagian fitur atau alur layanan sewaktu-waktu untuk peningkatan performa, pemeliharaan, atau pengembangan produk.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">12. Ketersediaan dan keamanan</h2>
              <p className="text-muted-foreground">
                Kami berupaya menjaga layanan tetap dapat diakses dan aman, namun tidak menjamin layanan akan selalu bebas gangguan, jeda jaringan, pemeliharaan server, atau kendala teknis pihak ketiga.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">13. Batasan tanggung jawab</h2>
              <p className="text-muted-foreground">
                Sejauh diizinkan oleh hukum yang berlaku, Kardioku tidak bertanggung jawab atas kerugian langsung maupun tidak langsung yang timbul dari penggunaan atau ketidakmampuan menggunakan layanan, termasuk keputusan kesehatan yang diambil tanpa konsultasi medis profesional.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">14. Perubahan syarat</h2>
              <p className="text-muted-foreground">
                Syarat & Ketentuan ini dapat diperbarui dari waktu ke waktu. Versi terbaru akan berlaku sejak ditampilkan di aplikasi, dan kelanjutan penggunaan layanan menandakan persetujuan Anda atas perubahan tersebut.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">15. Hukum yang berlaku dan kontak</h2>
              <p className="text-muted-foreground">
                Syarat & Ketentuan ini tunduk pada hukum yang berlaku di Republik Indonesia. Apabila terjadi perselisihan terkait penggunaan layanan, para pihak berupaya menyelesaikannya secara musyawarah terlebih dahulu.
              </p>
              <p className="text-muted-foreground">
                Pertanyaan terkait syarat & ketentuan dapat disampaikan melalui saluran resmi aplikasi Kardioku.
              </p>
            </section>
          </div>

          {/* Kolom Kanan: Ringkasan Singkat */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-[#0b5c73] text-white rounded-3xl p-6 sm:p-7 shadow-md space-y-4">
              <div className="text-xs font-extrabold tracking-wider uppercase text-white/80">
                RINGKASAN SINGKAT
              </div>
              <ul className="space-y-3 text-sm font-medium text-white/95">
                <li className="pb-2.5 border-b border-white/15">
                  Layanan ini adalah alat edukasi & pemantauan, bukan nasihat medis.
                </li>
                <li className="pb-2.5 border-b border-white/15">
                  Fitur dasar gratis digunakan.
                </li>
                <li className="pb-2.5 border-b border-white/15">
                  Gunakan secara wajar dan patuh hukum.
                </li>
                <li className="pb-2.5 border-b border-white/15">
                  Keputusan kesehatan tetap di tangan Anda & dokter.
                </li>
                <li>
                  Layanan disediakan apa adanya sesuai ketersediaan sistem.
                </li>
              </ul>
            </div>
          </aside>
        </div>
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
            <span onClick={() => handleNavigate(onNavigateToEdukasi)} className="cursor-pointer hover:underline">
              Edukasi
            </span>
            <span onClick={() => handleNavigate(onNavigateToTentang)} className="cursor-pointer hover:underline">
              Tentang
            </span>
            <span onClick={() => handleNavigate(onNavigateToPrivasi)} className="cursor-pointer hover:underline">
              Kebijakan Privasi
            </span>
            <span
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer hover:underline"
            >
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