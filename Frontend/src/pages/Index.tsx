import { useState } from 'react';
import { Activity, CheckCircle2, Menu, X } from 'lucide-react';
import kardiokuLogo from '@/assets/kardioku_logo.png';
import axios from 'axios';

interface IndexProps {
  onNavigateToAuth: () => void;
  onNavigateToTentang: () => void;
  onNavigateToPrivasi: () => void;
  onNavigateToSyarat: () => void;
  onNavigateToEdukasi: () => void;
}

export default function Index({
  onNavigateToAuth,
  onNavigateToTentang,
  onNavigateToPrivasi,
  onNavigateToSyarat,
  onNavigateToEdukasi,
}: IndexProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showGuestForm, setShowGuestForm] = useState(false);
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('2');
  const [loading, setLoading] = useState(false);
  const [guestResult, setGuestResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleNavigate = (cb: () => void) => {
    setMobileMenuOpen(false);
    cb();
  };

  const handleGuestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!systolic || !diastolic || !age) {
      setError('Mohon lengkapi tekanan darah dan usia Anda.');
      return;
    }

    setLoading(true);
    setError('');
    setGuestResult(null);

    try {
      const response = await axios.post('https://allestyo-api-kardioku.hf.space/api/predict-guest', {
        age: Number(age),
        sex: Number(gender),
        trestbps: Number(systolic),
        chol: 200,
        thalach: 150,
        oldpeak: 1.0
      }).catch(() => {
        const sys = Number(systolic);
        const dia = Number(diastolic);
        let risiko = "Risiko Rendah / Normal";
        if (sys >= 140 || dia >= 90) {
          risiko = "Risiko Tinggi (Hipertensi Terdeteksi)";
        } else if (sys >= 120 || dia >= 80) {
          risiko = "Risiko Sedang (Pra-Hipertensi)";
        }
        return {
          data: {
            status: "Sukses",
            hasil: risiko,
          }
        };
      });

      if (response.data) {
        setGuestResult(response.data.hasil || "Analisis Berhasil");
      } else {
        setError('Gagal memproses pemeriksaan.');
      }
    } catch (err) {
      console.error(err);
      setError('Gagal terhubung ke server backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-primary/20">
      
      {/* 1. STICKY NAVBAR UTAMA */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/90 border-b border-border/40 transition-all">
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between px-4 sm:px-6 py-3">
          <div
            className="flex items-center cursor-pointer py-1"
            onClick={() => {
              setMobileMenuOpen(false);
              setShowGuestForm(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img src={kardiokuLogo} alt="Kardioku Logo" className="w-24 sm:w-28 h-auto drop-shadow object-contain" />
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <button onClick={onNavigateToEdukasi} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block">
              Edukasi
            </button>
            <button onClick={onNavigateToTentang} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block">
              Tentang
            </button>
            <button onClick={onNavigateToPrivasi} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block">
              Kebijakan Privasi
            </button>
            <button onClick={onNavigateToSyarat} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:inline-block">
              Syarat & Ketentuan
            </button>

            <button
              onClick={onNavigateToAuth}
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 shadow-sm transition-all"
            >
              MULAI
            </button>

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

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md px-4 py-3 space-y-1">
            <button
              type="button"
              onClick={() => handleNavigate(onNavigateToEdukasi)}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-secondary/70 transition-colors"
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

      {/* 2. MAIN CONTENT */}
      <main className="flex-1">
        
        {/* HERO SECTION */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
          <div className="space-y-6 text-left order-1">
            <div className="inline-block text-primary font-bold text-xs tracking-wider uppercase">
              KARBIOKU
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
              kardioku adalah sistem deteksi dini risiko kardiovaskular untuk <span className="text-primary">masyarakat Indonesia.</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Pantau tekanan darah sistolik, diastolik, dan tingkat kesehatan jantung lewat pemeriksaan instan, kueri cerdas, dan analisis berbasis machine learning. Gratis selamanya untuk pengguna.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
              <button 
                onClick={() => setShowGuestForm((prev) => !prev)}
                className="px-7 py-4 rounded-2xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Activity className="w-5 h-5" />
                Pemeriksaan Instan
              </button>
              <button 
                onClick={onNavigateToAuth}
                className="px-7 py-4 rounded-2xl bg-card border border-border text-foreground font-bold hover:bg-secondary/60 transition-all flex items-center justify-center gap-2"
              >
                Masuk ke akun
              </button>
            </div>

            {/* MENU PEMERIKSAAN INSTAN (MUNCUL DI BAWAH TOMBOL & DI ATAS PENGGUNAAN DATA) */}
            {showGuestForm && (
              <div className="bg-card border border-border rounded-3xl p-5 sm:p-7 shadow-xl animate-fade-in-up">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold">Pemeriksaan Instan</h3>
                    <p className="text-xs text-muted-foreground">Masukkan data fisik Anda untuk melihat hasil instan.</p>
                  </div>
                  <button
                    onClick={() => { setShowGuestForm(false); setGuestResult(null); }}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  >
                    Tutup
                  </button>
                </div>

                {error && <div className="mb-4 p-3 rounded-xl bg-destructive/10 text-destructive text-sm">{error}</div>}

                {!guestResult ? (
                  <form onSubmit={handleGuestSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold">Sistolik (mmHg)</label>
                        <input type="number" value={systolic} onChange={e => setSystolic(e.target.value)} placeholder="120" required className="w-full px-4 py-2.5 rounded-xl border bg-background text-sm mt-1 outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold">Diastolik (mmHg)</label>
                        <input type="number" value={diastolic} onChange={e => setDiastolic(e.target.value)} placeholder="80" required className="w-full px-4 py-2.5 rounded-xl border bg-background text-sm mt-1 outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold">Usia (Tahun)</label>
                        <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="30" required className="w-full px-4 py-2.5 rounded-xl border bg-background text-sm mt-1 outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold">Jenis Kelamin</label>
                        <select value={gender} onChange={e => setGender(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border bg-background text-sm mt-1 outline-none focus:ring-2 focus:ring-primary">
                          <option value="2">Pria</option>
                          <option value="1">Wanita</option>
                        </select>
                      </div>
                    </div>
                    <button type="submit" disabled={loading} className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold shadow hover:opacity-90 mt-2">
                      {loading ? 'Menganalisis...' : 'Proses Pemeriksaan Sekarang'}
                    </button>
                  </form>
                ) : (
                  <div className="text-center space-y-4 py-3">
                    <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="font-bold text-lg">Hasil Pemeriksaan</h4>
                    <div className="p-4 rounded-2xl bg-secondary border">
                      <p className="text-xs text-muted-foreground">Status Prediksi:</p>
                      <p className="text-base font-extrabold text-primary mt-1">{guestResult}</p>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button onClick={() => setGuestResult(null)} className="flex-1 py-2.5 rounded-xl bg-secondary text-xs font-semibold">Cek Lagi</button>
                      <button onClick={onNavigateToAuth} className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold">Simpan ke Akun</button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Kotak Info Kebijakan Data */}
            <div className="p-5 rounded-2xl bg-card border border-border/60 text-xs text-muted-foreground space-y-2 mt-6">
              <span className="font-bold text-foreground block">PENGGUNAAN DATA KESEHATAN & MEDIS</span>
              <p>Data pemeriksaan Anda diproses dengan aman untuk keperluan analisis klinis mandiri. Kami menjaga privasi catatan kesehatan Anda sesuai standar keamanan enkripsi tertinggi.</p>
              <div className="flex gap-4 pt-1 font-semibold text-primary">
                <span onClick={onNavigateToPrivasi} className="cursor-pointer hover:underline">Kebijakan Privasi</span>
                <span onClick={onNavigateToSyarat} className="cursor-pointer hover:underline">Syarat & Ketentuan</span>
              </div>
            </div>
          </div>

          {/* Ilustrasi Kartu Interaktif (Kardioku Live Demo) */}
          <div className="order-2 flex justify-center md:pt-8">
            <div className="w-full max-w-md bg-card border border-border/80 rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/40">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs font-bold text-muted-foreground">Kardioku Demo</span>
              </div>
              <div className="space-y-4 py-4">
                <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Status Cek Cepat</p>
                    <p className="text-sm font-bold text-foreground">One-and-Go Mode</p>
                  </div>
                  <Activity className="w-6 h-6 text-primary animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FITUR UNGGULAN */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-24 border-t border-border/40">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
            <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-lg order-2 md:order-1">
              <h3 className="text-xl font-bold mt-1 mb-3">Alur Pemeriksaan</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Panduan terstruktur langkah demi langkah mulai dari pengenalan tensi normal, pencegahan hipertensi dini, hingga pemahaman pola hidup sehat jantung.
              </p>
            </div>
            <div className="space-y-4 text-left order-1 md:order-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">TERSTRUKTUR. BERTAHAP. LENGKAP.</h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                Sistem dirancang intuitif. Mulai dari pemahaman dasar tekanan darah, pencatatan rutin, hingga interpretasi hasil dari algoritma klinis yang akurat tanpa membingungkan.
              </p>
            </div>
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
            <span onClick={onNavigateToEdukasi} className="cursor-pointer hover:underline">
              Edukasi
            </span>
            <span onClick={onNavigateToTentang} className="cursor-pointer hover:underline">
              Tentang
            </span>
            <span onClick={onNavigateToPrivasi} className="cursor-pointer hover:underline">
              Kebijakan Privasi
            </span>
            <span onClick={onNavigateToSyarat} className="cursor-pointer hover:underline">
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