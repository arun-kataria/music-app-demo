import React, { useState } from "react";
import { PlaybackProvider } from "./context/PlaybackContext";
import { Sidebar } from "./components/Sidebar";
import { MainContent } from "./components/MainContent";
import { Player } from "./components/Player";
import { Menu, Smartphone, Music, X } from "lucide-react";

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <PlaybackProvider>
      <div 
        className="h-[100dvh] bg-black text-white flex flex-col font-sans overflow-hidden antialiased selection:bg-emerald-500/30 selection:text-emerald-400"
        id="spotify-app-root"
      >
        
        {/* MOBILE TOP NAVIGATION BRAND BAR */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 pt-safe bg-neutral-950 border-b border-neutral-900 shrink-0 z-30">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center">
              <Music className="text-black w-4 h-4 stroke-[2.5]" />
            </div>
            <span className="font-extrabold tracking-tight text-white text-base">Spotify.</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-1.5 bg-neutral-905 border border-neutral-800 rounded-lg text-neutral-300 hover:text-white"
              id="btn-mobile-menu-open"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* MAIN BODY CORE */}
        <div className="flex flex-1 overflow-hidden relative">
          
          {/* STATIC SIDEBAR (DESKTOP) */}
          <div className="hidden md:block w-64 lg:w-72 border-r border-neutral-950 shrink-0 h-full bg-black z-20">
            <Sidebar />
          </div>

          {/* TRANSITION COLLAPSED SIDEBAR (MOBILE DRAWER overlay) */}
          {isMobileMenuOpen && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden flex" id="mobile-drawer-overlay">
              <div className="w-72 max-w-[80vw] h-full bg-black shadow-2xl relative animate-slide-right pt-safe">
                <Sidebar onMobileClose={() => setIsMobileMenuOpen(false)} />
              </div>
              <div 
                className="flex-1" 
                onClick={() => setIsMobileMenuOpen(false)}
                title="Dismiss drawer"
              />
            </div>
          )}

          {/* MAIN SCROLLABLE DASHBOARD VIEWPORT */}
          <main className="flex-1 h-full bg-neutral-900 border-l border-neutral-950 flex flex-col min-w-0">
            <MainContent />
          </main>
        </div>

        {/* MEDIA PLAYER — floating card on mobile, docked on desktop */}
        <footer className="shrink-0 z-40 px-3 pb-safe md:px-0 md:pb-0">
          <Player />
        </footer>

      </div>
    </PlaybackProvider>
  );
}
