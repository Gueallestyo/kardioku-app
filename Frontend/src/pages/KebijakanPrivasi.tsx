import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import kardiokuLogo from '@/assets/kardioku_logo.png';

interface KebijakanPrivasiProps {
  onBackToLanding: () => void;
  onNavigateToAuth: () => void;
  onNavigateToTentang: () => void;
  onNavigateToSyarat: () => void;
  onNavigateToEdukasi?: () => void;
}

export default function KebijakanPrivasi({
  onBackToLanding,
  onNavigateToAuth,
  onNavigateToTentang,
  onNavigateToSyarat,
  onNavigateToEdukasi,
}: KebijakanPrivasiProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState({ page: 'privasi' }, '', '');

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
      {/* 1. STICKY NAVBAR UTAMA (Seragam dengan Landing Page & Tentang) */}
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
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-sm font-bold text-primary transition-colors hidden md:inline-block"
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
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold bg-primary/10 text-primary transition-colors"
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

      {/* 2. MAIN CONTENT - KEBIJAKAN PRIVASI */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 md:py-16">
        {/* Header Halaman */}
        <div className="space-y-3 max-w-3xl mb-12">
          <div className="inline-block text-primary font-bold text-xs tracking-wider uppercase">
            KEBIJAKAN PRIVASI
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
            Data kesehatan Anda tidak untuk dijual.
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Kardioku dirancang agar masyarakat dapat memantau risiko kardiovaskular secara mandiri dengan aman dan tenang. Kami hanya memproses data yang diperlukan untuk menjalankan akun, menyimpan riwayat pemeriksaan, menjaga keamanan, dan meningkatkan kualitas layanan.
          </p>
          <p className="text-[11px] font-semibold tracking-wider uppercase text-muted-foreground/80 pt-1">
            PEMBARUAN TERAKHIR: NOVEMBER 2026
          </p>
        </div>

        {/* Grid Konten Utama + Ringkasan Utama */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Kiri: 13 Poin Kebijakan */}
          <div className="lg:col-span-8 bg-card border border-border rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 text-sm leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">1. Ringkasan singkat</h2>
              <p className="text-muted-foreground">
                Kami tidak menjual data pribadi maupun data kesehatan Anda kepada pihak mana pun. Kami tidak meminta nomor rekening, saldo, atau portofolio finansial. Apabila dilakukan analisis atau riset agregat, informasi yang dibagikan hanya berupa ringkasan statistik anonim yang tidak mengidentifikasi pengguna secara individual.
              </p>
              <p className="text-muted-foreground">
                Kardioku adalah platform pemantauan mandiri dan edukasi kesehatan jantung. Kami bukan layanan darurat medis, rumah sakit, atau pengganti diagnosis dokter. Data pemeriksaan digunakan untuk membantu Anda memahami tren risiko secara mandiri.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">2. Data yang kami kumpulkan</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                <li>
                  <strong className="text-foreground font-semibold">Data akun:</strong> nama pengguna, email/identitas akun, serta kredensial yang dibutuhkan saat Anda mendaftar atau masuk ke aplikasi.
                </li>
                <li>
                  <strong className="text-foreground font-semibold">Data profil & pemeriksaan kesehatan:</strong> usia, jenis kelamin, tinggi/berat badan, tekanan darah sistolik dan diastolik, serta riwayat hasil penilaian risiko yang Anda inputkan.
                </li>
                <li>
                  <strong className="text-foreground font-semibold">Data teknis & perangkat:</strong> jenis perangkat, tipe browser, status sesi, serta metrik performa aplikasi.
                </li>
                <li>
                  <strong className="text-foreground font-semibold">Data analitik agregat:</strong> statistik penggunaan fitur secara umum untuk menjaga keandalan sistem.
                </li>
              </ul>
              <p className="text-muted-foreground pt-1">
                Untuk pemeriksaan instan tanpa akun, data input dapat diproses sementara di sesi/perangkat yang digunakan. Jika riwayat lokal dihapus atau browser dibersihkan, data yang tidak tersimpan ke akun mungkin tidak dapat dipulihkan.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">3. Data yang tidak kami kumpulkan</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                <li>Nomor rekening bank, nomor kartu kredit/debit, atau informasi keuangan pribadi.</li>
                <li>Nomor identitas kependudukan sensitif atau alamat rumah mendetail yang tidak diperlukan untuk fitur utama.</li>
                <li>Akses langsung ke daftar kontak pribadi di perangkat Anda tanpa izin eksplisit.</li>
                <li>Data pribadi tambahan yang tidak relevan dengan fungsi pemantauan risiko kardiovaskular.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">4. Cara kami memakai data</h2>
              <p className="text-muted-foreground">
                Data digunakan untuk membuat dan mengelola akun, menjalankan model prediksi risiko kardiovaskular, menampilkan riwayat pemeriksaan Anda, mengirim notifikasi penting (jika diaktifkan), mencegah penyalahgunaan sistem, serta memenuhi kewajiban hukum yang berlaku.
              </p>
              <p className="text-muted-foreground">
                Kami tidak menggunakan data pribadi Anda untuk menjual produk komersial pihak ketiga atau menggantikan pertimbangan klinis tenaga medis profesional.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">5. Akses gratis dan riset/kemitraan</h2>
              <p className="text-muted-foreground">
                Fitur pemantauan dasar Kardioku dirancang gratis untuk pengguna. Apabila suatu saat terdapat kerja sama akademik, institusi kesehatan, atau evaluasi model, informasi yang dibagikan hanya berupa insight agregat anonim yang tidak dapat menelusuri identitas individu.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">6. Pihak ketiga yang membantu layanan</h2>
              <p className="text-muted-foreground">
                Kami dapat menggunakan layanan infrastruktur cloud/API, penyimpanan data, analitik performa, dan layanan notifikasi untuk menjalankan aplikasi secara stabil. Penyedia layanan memproses data sesuai perannya untuk mendukung operasional sistem Kardioku.
              </p>
              <p className="text-muted-foreground">
                Kami berupaya memilih layanan pendukung dengan standar keamanan yang memadai dan membatasi akses data hanya sesuai kebutuhan teknis.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">7. Penyimpanan lokal, cookies, dan analitik</h2>
              <p className="text-muted-foreground">
                Aplikasi dapat menggunakan penyimpanan lokal browser (seperti tema gelap/terang, preferensi sesi, dan status navigasi) serta teknologi serupa agar pengalaman penggunaan tetap mulus. Mengatur ulang atau menghapus data browser dapat memengaruhi preferensi lokal tersebut.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">8. Retensi dan penghapusan data</h2>
              <p className="text-muted-foreground">
                Data akun dan riwayat pemeriksaan disimpan selama akun aktif atau diperlukan untuk menyediakan layanan kepada Anda. Jika akun dihapus atau permintaan penghapusan diajukan, kami akan menghapus atau menganonimkan data dalam batas waktu yang wajar, kecuali penyimpanan lanjutan diwajibkan oleh ketentuan hukum atau keamanan.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">9. Hak Anda</h2>
              <p className="text-muted-foreground">
                Sesuai ketentuan perlindungan data yang berlaku, Anda berhak meminta akses, pembaruan/koreksi, atau penghapusan data pribadi yang terkait dengan akun Anda. Kami dapat melakukan verifikasi identitas terlebih dahulu demi menjaga keamanan data Anda.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">10. Anak dan remaja</h2>
              <p className="text-muted-foreground">
                Apabila layanan digunakan oleh remaja atau pengguna di bawah usia dewasa, penggunaan serta pencatatan data kesehatan sebaiknya dilakukan dengan pendampingan dan sepengetahuan orang tua atau wali.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">11. Keamanan</h2>
              <p className="text-muted-foreground">
                Kami menerapkan langkah pengamanan teknis dan prosedural—seperti transmisi terenkripsi, pengaturan autentikasi, dan pembatasan akses—untuk melindungi data pengguna. Namun, tidak ada sistem elektronik atau transmisi jaringan yang sepenuhnya bebas dari risiko.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">12. Perubahan kebijakan</h2>
              <p className="text-muted-foreground">
                Kebijakan Privasi ini dapat diperbarui sewaktu-waktu seiring pengembangan fitur, perubahan infrastruktur, atau regulasi yang berlaku. Pembaruan penting akan diinformasikan melalui halaman atau aplikasi Kardioku.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">13. Kontak</h2>
              <p className="text-muted-foreground">
                Jika Anda memiliki pertanyaan terkait privasi atau pengelolaan data pada aplikasi Kardioku, silakan hubungi tim pengembang melalui saluran dukungan resmi aplikasi.
              </p>
            </section>
          </div>

          {/* Kolom Kanan: Ringkasan Utama */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-primary/10 border border-primary/20 rounded-3xl p-6 sm:p-7 shadow-sm space-y-4">
              <div className="text-xs font-extrabold tracking-wider uppercase text-primary">
                RINGKASAN UTAMA
              </div>
              <ul className="space-y-3 text-sm font-semibold text-foreground">
                <li className="pb-2.5 border-b border-primary/15">
                  Tidak menjual data pribadi maupun data kesehatan.
                </li>
                <li className="pb-2.5 border-b border-primary/15">
                  Tidak meminta data rekening atau informasi finansial.
                </li>
                <li className="pb-2.5 border-b border-primary/15">
                  Analisis & riset bersifat agregat dan anonim.
                </li>
                <li>
                  Fitur pemantauan dasar gratis untuk pengguna.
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
            <span
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer hover:underline"
            >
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