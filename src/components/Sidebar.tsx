import React from "react";
import { 
  Home, 
  Search, 
  Library, 
  Smartphone, 
  Music2, 
  Heart, 
  Plus, 
  Disc,
  X
} from "lucide-react";
import { usePlayback } from "../context/PlaybackContext";

interface SidebarProps {
  onMobileClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onMobileClose }) => {
  const { 
    activeTab, 
    setActiveTab, 
    playlists, 
    selectedPlaylistId, 
    setSelectedPlaylistId 
  } = usePlayback();

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "search", label: "Search", icon: Search },
    { id: "library", label: "Your Library", icon: Library },
    { id: "guide", label: "Mobile Dev Hub", icon: Smartphone },
  ] as const;

  const handlePlaylistClick = (playlistId: string) => {
    setSelectedPlaylistId(playlistId);
    setActiveTab("home"); // Redirect to home context grid to render the playlist contents
    if (onMobileClose) onMobileClose();
  };

  const handleNavClick = (tabId: "home" | "search" | "library" | "guide") => {
    setActiveTab(tabId);
    if (tabId !== "home") {
      setSelectedPlaylistId(null);
    }
    if (onMobileClose) onMobileClose();
  };

  return (
    <aside className="w-full h-full bg-black text-neutral-400 p-6 flex flex-col justify-between border-r border-white/5" id="spotify-sidebar">
      <div className="space-y-8">
        {/* Header Branding */}
        <div className="flex items-center justify-between mb-2">
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 text-white cursor-pointer hover:opacity-95 active:scale-95 transition"
            id="brand-header"
          >
            <div className="w-8 h-8 bg-[#1DB954] rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-black rounded-full"></div>
            </div>
            <span className="text-xl font-bold tracking-tight text-white antialiased">
              Spotify<span className="text-[#1DB954]">.</span>
            </span>
          </div>

          {/* Mobile close button if active */}
          {onMobileClose && (
            <button 
              onClick={onMobileClose} 
              className="md:hidden p-1.5 bg-white/5 border border-white/10 rounded-full text-neutral-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Global Navigation links */}
        <nav className="space-y-4" id="global-navigation-rail">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && (item.id !== "home" || !selectedPlaylistId);
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-4 px-1 py-1 text-sm font-semibold transition-all relative group ${
                  isActive 
                    ? "text-white" 
                    : "hover:text-white text-gray-400"
                }`}
                id={`sidebar-link-${item.id}`}
              >
                <div className={`w-5 h-5 border-2 rounded-sm transition-all flex items-center justify-center shrink-0 ${
                  isActive 
                    ? "border-white bg-white/10" 
                    : "border-gray-400 group-hover:border-white"
                }`}>
                  {isActive && <div className="w-1.5 h-1.5 bg-[#1DB954] rounded-sm"></div>}
                </div>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Playlists Quick Access Container */}
        <div className="pt-6 border-t border-white/10 flex flex-col h-[calc(100vh-390px)] min-h-[160px]">
          <div className="flex items-center justify-between px-1 mb-4">
            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">PLAYLISTS ({playlists.length})</span>
            <button 
              onClick={() => handleNavClick("home")} 
              className="text-gray-500 hover:text-white p-0.5 rounded hover:bg-white/5 transition"
              title="Browse all 20 Playlists"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent flex-1 space-y-2 pr-1 text-sm text-gray-400" id="sidebar-playlists-list">
            {playlists.map((pl, index) => {
              const isSelected = selectedPlaylistId === pl.id && activeTab === "home";
              const prefixNumber = String(index + 1).padStart(2, "0");
              return (
                <button
                  key={pl.id}
                  onClick={() => handlePlaylistClick(pl.id)}
                  className={`w-full text-left py-1 rounded transition duration-200 truncate flex items-center gap-2 group ${
                    isSelected
                      ? "text-[#1DB954] font-bold"
                      : "text-gray-400 hover:text-white"
                  }`}
                  id={`sidebar-pl-${pl.id}`}
                >
                  <span className={`font-mono text-xs shrink-0 ${isSelected ? "text-[#1DB954]" : "text-gray-600 group-hover:text-gray-400"}`}>
                    {prefixNumber}.
                  </span>
                  <span className="truncate">{pl.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Attribution Card */}
      <div className="bg-white/5 p-4 rounded-md border border-white/5 space-y-2 mt-auto" id="sidebar-foot-note">
        <div className="flex items-center justify-between pb-1">
          <span className="font-bold text-[10px] bg-[#1DB954]/20 text-[#1DB954] px-1.5 py-0.5 rounded tracking-wider uppercase">Local Audio Engine</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954]"></span>
        </div>
        <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
          Choose from 20 bespoke premium soundlists. Plays real, instant audio on command.
        </p>
      </div>
    </aside>
  );
};
