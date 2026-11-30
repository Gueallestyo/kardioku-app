import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import kardiokuLogo from '@/assets/kardioku_logo.png';

interface TentangProps {
  onBackToLanding: () => void;
  onNavigateToAuth: () => void;
  onNavigateToPrivasi?: () => void;
  onNavigateToSyarat?: () => void;
  onNavigateToEdukasi?: () => void;
}

export default function Tentang({
  onBackToLanding,
  onNavigateToAuth,
  onNavigateToPrivasi,
  onNavigateToSyarat,
  onNavigateToEdukasi,
}: TentangProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState({ page: 'tentang' }, '', '');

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
      
      {/* 1. STICKY NAVBAR UTAMA (Disamakan Persis dengan Landing Page) */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/90 border-b border-border/40 transition-all">
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between px-4 sm:px-6 py-3">
          <div
            className="flex items-center cursor-pointer py-1"
            onClick={() => handleNavigate(onBackToLanding)}
          >
            <img src={kardiokuLogo} alt="Kardioku Logo" className="w-24 sm:w-28 h-auto drop-shadow object-contain" />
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
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-sm font-bold text-primary transition-colors hidden md:inline-block"
            >
              Tentang
            </button>
            {onNavigateToPrivasi && (
              <button
                type="button"
                onClick={() => handleNavigate(onNavigateToPrivasi)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block"
              >
                Kebijakan Privasi
              </button>
            )}
            {onNavigateToSyarat && (
              <button
                type="button"
                onClick={() => handleNavigate(onNavigateToSyarat)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block"
              >
                Syarat & Ketentuan
              </button>
            )}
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
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold bg-primary/10 text-primary transition-colors"
            >
              Tentang
            </button>
            {onNavigateToPrivasi && (
              <button
                type="button"
                onClick={() => handleNavigate(onNavigateToPrivasi)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-secondary/70 transition-colors"
              >
                Kebijakan Privasi
              </button>
            )}
            {onNavigateToSyarat && (
              <button
                type="button"
                onClick={() => handleNavigate(onNavigateToSyarat)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-secondary/70 transition-colors"
              >
                Syarat & Ketentuan
              </button>
            )}
          </div>
        )}
      </header>

      {/* 2. MAIN CONTENT - TENTANG */}
      <main className="flex-1 max-w-5xl mx-auto px-6 py-12 md:py-16 space-y-16">
        
        {/* HEADER SECTION */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-block text-primary font-bold text-xs tracking-wider uppercase">
            TENTANG KARDIOKU
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
            Deteksi dini risiko jantung untuk masyarakat Indonesia, <span className="text-primary">semudah pemeriksaan mandiri.</span>
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Banyak masyarakat ingin memantau kesehatan kardiovaskular sejak dini, tapi terhalang di titik yang sama: bingung membaca hasil tensi, takut salah langkah, atau belum tahu harus mulai dari mana. Kardioku hadir untuk memutus pola itu.
          </p>
        </div>

        {/* GRID: KENAPA KAMI ADA & VISI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-card border border-border rounded-3xl p-8 shadow-sm space-y-4">
            <h3 className="text-xl font-bold">Kenapa Kardioku ada</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Terlalu banyak orang mulai dari tempat yang salah: mengabaikan tanda-tanda hipertensi ringan hingga berujung pada komplikasi serius yang tidak disadari.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Di Kardioku, pemeriksaan kesehatan jantung dipecah menjadi penilaian instan yang didukung oleh model machine learning (Random Forest & K-Means). Materi edukasi dibuat bertahap dan dekat dengan kehidupan sehari-hari masyarakat Indonesia.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Kami tidak menjanjikan kesehatan instan tanpa usaha, dan kami tidak menggantikan diagnosis dokter. Kami membuka aksesnya. Selebihnya, keputusan gaya hidup sehat tetap ada di tangan Anda.
            </p>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-3xl p-8 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-bold text-primary tracking-wider uppercase">Visi</span>
              <h3 className="text-xl font-bold mt-2 mb-3">Menjadi pintu masuk pertama ke pemantauan kesehatan jantung bagi masyarakat Indonesia.</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Kami ingin membuat proses deteksi dini tidak lagi menakutkan atau rumit, sehingga setiap orang dapat mengambil tindakan preventif lebih awal.
            </p>
          </div>
        </div>

        {/* MISI SECTION */}
        <div className="space-y-6 pt-6">
          <span className="text-xs font-bold text-primary tracking-widest uppercase">Misi</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Membantu masyarakat mulai menjaga kesehatan jantung dengan paham dan percaya diri.
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed max-w-3xl">
            Kardioku melakukannya lewat sistem pemeriksaan cepat (One-and-Go), kueri cerdas, glosarium istilah medis yang mudah dipahami, serta pencatatan riwayat berbasis akun yang aman. Semua fitur dasar dirancang gratis selamanya untuk pengguna.
          </p>
        </div>

        {/* YANG KAMI PEGANG (4 PILAR) */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold">Pilar Utama Kami</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-2">
              <h4 className="font-bold text-foreground">Gratis untuk Pengguna</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Pemeriksaan dasar dan pemantauan riwayat dirancang gratis. Setiap orang berhak mendapatkan akses deteksi dini tanpa hambatan biaya.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-2">
              <h4 className="font-bold text-foreground">Analisis Berbasis Data Klinis</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Parameter tekanan darah diproses menggunakan algoritma machine learning yang dirancang untuk memberikan estimasi tingkat risiko secara objektif.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-2">
              <h4 className="font-bold text-foreground">Privasi Data Medis Terjaga</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Data kesehatan Anda adalah privasi mutlak. Kami menerapkan standar enkripsi dan penyimpanan lokal yang aman dan terlindungi.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-2">
              <h4 className="font-bold text-foreground">Edukasi Bukan Pengganti Dokter</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Kardioku adalah instrumen pemantauan mandiri dan edukasi awal. Konsultasi medis profesional dengan dokter tetap menjadi rujukan utama.
              </p>
            </div>
          </div>
        </div>

        {/* BANNER BAWAH */}
        <div className="bg-card border border-border/80 rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-4 bg-gradient-to-br from-primary/5 via-card to-primary/10">
          <h3 className="text-xl sm:text-2xl font-bold">Kenali kondisi jantung Anda hari ini, cegah risiko sejak dini.</h3>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            Mulailah dari pemeriksaan instan atau buat akun gratis untuk merekam perkembangan tekanan darah Anda secara berkala.
          </p>
          <div className="pt-2">
            <button 
              type="button"
              onClick={() => handleNavigate(onNavigateToAuth)}
              className="px-8 py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
            >
              MULAI SEKARANG
            </button>
          </div>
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
            {onNavigateToEdukasi && (
              <span onClick={() => handleNavigate(onNavigateToEdukasi)} className="cursor-pointer hover:underline">
                Edukasi
              </span>
            )}
            <span
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer hover:underline"
            >
              Tentang
            </span>
            {onNavigateToPrivasi && (
              <span onClick={() => handleNavigate(onNavigateToPrivasi)} className="cursor-pointer hover:underline">
                Kebijakan Privasi
              </span>
            )}
            {onNavigateToSyarat && (
              <span onClick={() => handleNavigate(onNavigateToSyarat)} className="cursor-pointer hover:underline">
                Syarat & Ketentuan
              </span>
            )}
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/80">
          <p>© 2026 kardioku.</p>
        </div>
      </footer>

    </div>
  );
}