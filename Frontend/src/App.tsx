import { useState, useEffect } from 'react';
import Index from './pages/Index';
import Auth from './pages/Auth';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Tentang from './pages/Tentang';
import KebijakanPrivasi from './pages/KebijakanPrivasi';
import SyaratKetentuan from './pages/SyaratKetentuan';
import Edukasi from './pages/Edukasi';
import { getCurrentUser, setCurrentUser, UserProfile } from './lib/store';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import kardiokuLogoHati from '@/assets/kardio_logo.png';
import OneSignal from 'react-onesignal';

const queryClient = new QueryClient();
const SPLASH_SESSION_KEY = 'kardioku_splash_shown';

type AppScreen = 'landing' | 'auth' | 'onboarding' | 'dashboard' | 'tentang' | 'privasi' | 'syarat' | 'edukasi';

function shouldDisplaySplash(): boolean {
  try {
    if (sessionStorage.getItem(SPLASH_SESSION_KEY) === 'true') {
      return false;
    }
    sessionStorage.setItem(SPLASH_SESSION_KEY, 'true');
    return true;
  } catch {
    return true;
  }
}

export default function App() {
  useEffect(() => {
    const saved = localStorage.getItem('kardioku_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    OneSignal.init({
      appId: "3b19f501-d74d-42f5-a41c-aff4fce9ceeb",
      allowLocalhostAsSecureOrigin: true 
    });
  }, []);

  const [screen, setScreen] = useState<AppScreen>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showSplash, setShowSplash] = useState<boolean>(() => shouldDisplaySplash());

  useEffect(() => {
    const current = getCurrentUser();
    if (current) {
      if (!current.umur || current.umur === 0) {
        setCurrentUser(null);
        setUser(null);
        setScreen('landing');
      } else {
        setUser(current);
        setScreen('dashboard');
      }
    } else {
      setScreen('landing');
    }

    if (!showSplash) return;

    const splashTimer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);

    return () => clearTimeout(splashTimer);
  }, [showSplash]);

  const handleAuthenticated = () => {
    const current = getCurrentUser();
    if (current) {
      setUser(current);
      if (!current.umur || current.umur === 0) {
        setScreen('onboarding');
      } else {
        setScreen('dashboard');
      }
    }
  };

  const handleOnboardingComplete = (updated: UserProfile) => {
    setUser(updated);
    setScreen('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUser(null);
    try {
      sessionStorage.removeItem(SPLASH_SESSION_KEY);
    } catch {
      // Abaikan jika sessionStorage tidak tersedia
    }
    setScreen('landing');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        
        {showSplash ? (
          <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-secondary via-background to-secondary">
            <div className="flex flex-col items-center animate-fade-in-up">
              <img
                src={kardiokuLogoHati}
                alt="Kardioku Logo"
                className="w-28 h-28 sm:w-32 sm:h-32 object-contain animate-pulse mb-6 select-none"
              />
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0c82a3] animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#ff4b6a] animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#0c82a3] animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            {screen === 'landing' && (
              <Index 
                onNavigateToAuth={() => setScreen('auth')} 
                onNavigateToTentang={() => setScreen('tentang')}
                onNavigateToPrivasi={() => setScreen('privasi')}
                onNavigateToSyarat={() => setScreen('syarat')}
                onNavigateToEdukasi={() => setScreen('edukasi')}
              />
            )}

            {screen === 'edukasi' && (
              <Edukasi
                onBackToLanding={() => setScreen('landing')}
                onNavigateToAuth={() => setScreen('auth')}
                onNavigateToTentang={() => setScreen('tentang')}
                onNavigateToPrivasi={() => setScreen('privasi')}
                onNavigateToSyarat={() => setScreen('syarat')}
              />
            )}

            {screen === 'tentang' && (
              <Tentang 
                onBackToLanding={() => setScreen('landing')}
                onNavigateToAuth={() => setScreen('auth')}
                onNavigateToPrivasi={() => setScreen('privasi')}
                onNavigateToSyarat={() => setScreen('syarat')}
                onNavigateToEdukasi={() => setScreen('edukasi')}
              />
            )}

            {screen === 'privasi' && (
              <KebijakanPrivasi
                onBackToLanding={() => setScreen('landing')}
                onNavigateToAuth={() => setScreen('auth')}
                onNavigateToTentang={() => setScreen('tentang')}
                onNavigateToSyarat={() => setScreen('syarat')}
                onNavigateToEdukasi={() => setScreen('edukasi')}
              />
            )}

            {screen === 'syarat' && (
              <SyaratKetentuan
                onBackToLanding={() => setScreen('landing')}
                onNavigateToAuth={() => setScreen('auth')}
                onNavigateToTentang={() => setScreen('tentang')}
                onNavigateToPrivasi={() => setScreen('privasi')}
                onNavigateToEdukasi={() => setScreen('edukasi')}
              />
            )}

            {screen === 'auth' && (
              <Auth 
                onAuthenticated={handleAuthenticated} 
                onBackToLanding={() => setScreen('landing')} 
              />
            )}

            {screen === 'onboarding' && user && (
              <Onboarding user={user} onComplete={handleOnboardingComplete} onCancel={handleLogout} />
            )}

            {screen === 'dashboard' && user && (
              <Dashboard user={user} onLogout={handleLogout} />
            )}
          </div>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
}