import React, { useState, useEffect } from "react";
import { 
  Play, 
  Pause, 
  Search, 
  Clock, 
  User, 
  Disc, 
  Sparkles, 
  TrendingUp, 
  Shuffle, 
  AlertCircle,
  HelpCircle,
  ChevronLeft,
  ListMusic
} from "lucide-react";
import { usePlayback } from "../context/PlaybackContext";
import { Playlist, Song } from "../types";
import { InstallGuide } from "./InstallGuide";

export const MainContent: React.FC = () => {
  const {
    currentSong,
    isPlaying,
    playlists,
    selectedPlaylistId,
    searchQuery,
    activeTab,
    setSelectedPlaylistId,
    setSearchQuery,
    setActiveTab,
    playSong,
    togglePlay
  } = usePlayback();

  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [greeting, setGreeting] = useState("Hello");

  // Determine dynamic greeting based on current local time
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  const activePlaylist = playlists.find(p => p.id === selectedPlaylistId);

  // Filter playlists based on tab category
  const filteredPlaylists = playlists.filter(pl => {
    const matchesCategory = filterCategory === "All" || pl.category === filterCategory;
    const matchesSearch = pl.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pl.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate high-productivity quick-play tracks for searching index
  const allSongs: Song[] = playlists.flatMap(p => p.songs);
  const matchedSongs = allSongs.filter(song => 
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePlayPlaylist = (playlist: Playlist) => {
    if (playlist.songs.length === 0) return;
    
    // If we're already playing a song from this playlist, toggling is expectation
    const isCurrentlyOnThisPlaylist = currentSong && playlist.songs.some(s => s.id === currentSong.id);
    if (isCurrentlyOnThisPlaylist) {
      togglePlay();
    } else {
      playSong(playlist.songs[0], playlist);
    }
  };

  // 1. MOBILE DEV HUB TAB
  if (activeTab === "guide") {
    return (
      <div className="flex-1 bg-[#030303] overflow-y-auto pb-above-player" id="main-view-guide">
        <div className="border-b border-white/10 bg-black py-6 px-4 md:px-8">
          <span className="font-mono text-xs text-[#1DB954] uppercase tracking-widest font-bold">DEVICE MANIFEST</span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-1">Mobile Dev Hub</h1>
        </div>
        <div className="p-4 md:p-8">
          <InstallGuide />
        </div>
      </div>
    );
  }

  // 2. PLAYLIST DETAILS SUB-VIEW (OVERLAY)
  if (selectedPlaylistId && activePlaylist) {
    return (
      <div className="flex-1 bg-[#030303] overflow-y-auto pb-above-player text-white" id={`main-view-playlist-detail-${selectedPlaylistId}`}>
        
        {/* Detail Hero Section */}
        <div className={`p-6 md:p-10 bg-gradient-to-b ${activePlaylist.coverGradient} flex flex-col md:flex-row items-end gap-6 relative min-h-[300px] border-b border-white/5`}>
          
          {/* Back Action button */}
          <button 
            onClick={() => setSelectedPlaylistId(null)}
            className="absolute top-6 left-6 flex items-center gap-1.5 px-4 py-2 bg-black border border-white/10 hover:bg-white/5 transition text-xs font-semibold tracking-wider uppercase cursor-pointer z-10"
            id="btn-back-playlist-detail"
          >
            <ChevronLeft className="w-4 h-4 text-[#1DB954]" />
            <span>Back to grid</span>
          </button>

          {/* Large cover decorative frame */}
          <div className="w-40 h-40 md:w-48 md:h-48 bg-black/40 shadow-2xl shrink-0 flex items-center justify-center border border-white/15 relative group overflow-hidden">
            <span className="text-white/20 font-bold group-hover:scale-110 transition duration-700">
              <Disc className="w-20 h-20 md:w-24 md:h-24 animate-spin-slow text-neutral-400 opacity-60" />
            </span>
          </div>

          <div className="space-y-3 mt-4 md:mt-0 flex-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#1DB954] bg-[#1DB954]/10 px-2 py-0.5 border border-[#1DB954]/20">
              {activePlaylist.category} Playlist
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{activePlaylist.name}</h1>
            <p className="text-gray-300 text-sm md:text-sm max-w-xl font-medium leading-relaxed">{activePlaylist.description}</p>
            <div className="text-xs text-gray-400 font-mono flex items-center gap-2">
              <span className="text-[#1DB954] font-bold">Standard Audio Engine</span>
              <span>•</span>
              <span>{activePlaylist.songs.length} premium channels</span>
            </div>
          </div>
        </div>

        {/* Action Controls band */}
        <div className="p-6 md:px-10 py-5 flex items-center gap-4 bg-black border-b border-white/5">
          <button
            onClick={() => handlePlayPlaylist(activePlaylist)}
            className="flex items-center gap-2 px-6 py-3 bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold uppercase tracking-widest text-xs transition duration-150 cursor-pointer"
            id={`btn-play-all-playlist-${selectedPlaylistId}`}
          >
            {currentSong && activePlaylist.songs.some(s => s.id === currentSong.id) && isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current ml-[1px]" />
                <span>PLAY ALL</span>
              </>
            )}
          </button>
          <button 
            onClick={() => setActiveTab("guide")}
            className="flex items-center gap-1.5 px-5 py-3 bg-[#1a1a1a] hover:bg-white/10 border border-white/10 text-white font-bold text-xs uppercase tracking-widest transition duration-150 cursor-pointer"
            id="btn-rn-conversion-hint"
          >
            Convert to React Native
          </button>
        </div>

        {/* Tracks Table */}
        <div className="px-6 md:px-10 py-6">
          <div className="grid grid-cols-12 border-b border-white/10 pb-3 text-xs font-bold text-gray-500 uppercase tracking-widest px-4 select-none">
            <span className="col-span-1 text-center">#</span>
            <span className="col-span-6 md:col-span-5">Title</span>
            <span className="col-span-5 md:col-span-4 hidden md:block">Album</span>
            <span className="col-span-5 md:col-span-2 text-right flex items-center justify-end gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#1DB954]" /> DURATION
            </span>
          </div>

          <div className="space-y-1 mt-3" id="tracks-list-viewport">
            {activePlaylist.songs.map((song, index) => {
              const isCurrent = currentSong?.id === song.id;
              return (
                <div
                  key={song.id}
                  onClick={() => playSong(song, activePlaylist)}
                  className={`grid grid-cols-[40px_1fr_1fr_80px] md:grid-cols-12 items-center p-3 text-sm transition duration-150 hover:bg-white/5 cursor-pointer relative ${
                    isCurrent ? "bg-white/10 border-l-2 border-[#1DB954] text-white font-semibold" : "text-gray-400"
                  }`}
                  id={`track-item-${song.id}`}
                >
                  {/* Play count index */}
                  <div className="col-span-1 text-center font-mono text-gray-500 text-xs">
                    {isCurrent && isPlaying ? (
                      <span className="flex items-end justify-center gap-[1.5px] h-3.5 w-full">
                        <span className="w-[2px] bg-[#1DB954] animate-bar-jump-1 h-2"></span>
                        <span className="w-[2px] bg-[#1DB954] animate-bar-jump-2 h-3.5"></span>
                        <span className="w-[2px] bg-[#1DB954] animate-bar-jump-3 h-1"></span>
                      </span>
                    ) : (
                      String(index + 1).padStart(2, "0")
                    )}
                  </div>

                  {/* Title / Artist Details */}
                  <div className="col-span-6 md:col-span-5 flex flex-col justify-center truncate">
                    <span className={`truncate text-sm ${isCurrent ? "text-[#1DB954]" : "text-white"}`}>{song.title}</span>
                    <span className="text-xs text-gray-500 truncate mt-0.5 group-hover:text-gray-400">{song.artist}</span>
                  </div>

                  {/* Album Name */}
                  <div className="col-span-5 md:col-span-4 hidden md:block text-gray-400 truncate text-xs font-mono">
                    {song.album}
                  </div>

                  {/* Play action and duration */}
                  <div className="col-span-5 md:col-span-2 text-right font-mono text-xs text-gray-400 flex items-center justify-end gap-3.5">
                    <span className="duration-label text-gray-500">{song.duration}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 3. HOME VIEW (MAIN GRID DASHBOARD)
  if (activeTab === "home") {
    return (
      <div className="flex-1 bg-[#030303] overflow-y-auto pb-above-player text-white p-6 md:p-10" id="main-view-home-grid">
        
        {/* Dynamic Welcoming Header Banner */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight antialiased">
              {greeting}, listener
            </h1>
            <p className="text-gray-400 text-xs md:text-sm mt-1 font-mono uppercase tracking-wider">Premium Sound Manifest • Unlimited stream flows.</p>
          </div>

          {/* Micro Search widget */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search active playlists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black text-xs text-neutral-200 pl-9 pr-4 py-3 border border-white/10 focus:outline-none focus:border-[#1DB954] transition font-mono uppercase tracking-wider"
              id="micro-search-input"
            />
          </div>
        </div>

        {/* Featured Bento Grid (First 6 Playlists for quick look) */}
        <div className="mb-10 select-none" id="dashboard-featured-panel">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#1DB954] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#1DB954]"></span> HOT ROTATES
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {playlists.slice(0, 6).map((pl) => {
              const isPlayingHere = currentSong && pl.songs.some(s => s.id === currentSong.id) && isPlaying;
              return (
                <div
                  key={pl.id}
                  className="bg-[#0c0c0c] hover:bg-white/5 overflow-hidden flex items-center justify-between group cursor-pointer transition border border-white/5 relative p-1"
                  onClick={() => setSelectedPlaylistId(pl.id)}
                  id={`featured-${pl.id}`}
                >
                  <div className="flex items-center min-w-0">
                    <div className={`w-14 h-14 bg-gradient-to-tr ${pl.coverGradient} flex items-center justify-center shrink-0`}>
                      <ListMusic className="w-5 h-5 text-white/50" />
                    </div>
                    <span className="font-bold text-sm tracking-tight px-4 truncate">{pl.name}</span>
                  </div>

                  {/* Play Action Float button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlayPlaylist(pl);
                    }}
                    className="mr-3 w-8 h-8 bg-[#1DB954] text-black flex items-center justify-center shadow-lg transition opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 duration-200 hover:scale-105"
                    id={`btn-play-featured-${pl.id}`}
                  >
                    {isPlayingHere ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-[1px]" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category filtering Pills bar */}
        <div className="flex flex-wrap gap-2 mb-8" id="dashboard-category-filters">
          {["All", "Chill", "Energy", "Focus", "Mood"].map((category) => (
            <button
              key={category}
              onClick={() => setFilterCategory(category)}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-wider transition duration-150 border ${
                filterCategory === category
                  ? "border-white bg-white text-black"
                  : "border-white/10 text-gray-400 hover:border-gray-500 hover:text-white"
              }`}
              id={`cat-filter-btn-${category}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* The Full 20 Playlists Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gray-500"></span> ALL STATIONS ({filteredPlaylists.length})
            </h2>
            {searchQuery && (
              <span className="text-xs text-[#1DB954] font-mono uppercase tracking-widest">FILTERED: "{searchQuery}"</span>
            )}
          </div>

          {filteredPlaylists.length === 0 ? (
            <div className="p-16 text-center bg-black border border-white/10 text-gray-500 select-none">
              <AlertCircle className="w-10 h-10 text-gray-700 mx-auto mb-3" />
              <p className="font-mono text-xs uppercase tracking-wider">No matching channels found.</p>
              <button 
                onClick={() => { setFilterCategory("All"); setSearchQuery(""); }} 
                className="mt-4 text-xs text-[#1DB954] hover:underline font-mono uppercase tracking-widest"
              >
                Reset catalog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6" id="main-playlists-grid">
              {filteredPlaylists.map((pl) => {
                const isPlayingThisPl = currentSong && pl.songs.some(s => s.id === currentSong.id) && isPlaying;
                return (
                  <div
                    key={pl.id}
                    onClick={() => setSelectedPlaylistId(pl.id)}
                    className="border border-white/10 bg-[#070707] p-4 hover:bg-white/5 transition duration-300 group cursor-pointer relative"
                    id={`pl-card-${pl.id}`}
                  >
                    {/* Hover floating Play Action button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePlayPlaylist(pl);
                      }}
                      className="absolute right-6 bottom-24 w-10 h-10 bg-[#1DB954] text-black flex items-center justify-center shadow-2xl transition opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-200 hover:scale-105 z-10"
                      id={`btn-play-card-${pl.id}`}
                    >
                      {isPlayingThisPl ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                    </button>

                    <div className="aspect-square bg-neutral-900 flex items-center justify-center relative border border-white/15 overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-tr ${pl.coverGradient} opacity-90`} />
                      <ListMusic className="w-10 h-10 text-white/40 relative z-10" />
                    </div>

                    <div className="mt-4">
                      <h3 className="font-bold text-sm truncate text-white">{pl.name}</h3>
                      <p className="text-xs text-gray-400 line-clamp-2 mt-1 leading-normal font-medium h-8">{pl.description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] font-mono font-bold tracking-widest text-gray-500">
                      <span>{pl.category}</span>
                      <span className="text-[#1DB954]">{pl.songs.length} TRACKS</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 4. SEARCH VIEW TAB
  if (activeTab === "search") {
    return (
      <div className="flex-1 bg-[#030303] overflow-y-auto pb-above-player text-white p-6 md:p-10" id="main-view-search">
        <div className="max-w-3xl mb-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Search Catalog</h1>
          <p className="text-gray-400 text-xs md:text-sm mb-6 uppercase tracking-wider font-mono">Stream and monitor real-time local channels instant catalog.</p>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search target channels, titles, artists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black text-sm text-neutral-200 pl-12 pr-4 py-3.5 border border-white/10 focus:outline-none focus:border-[#1DB954] font-mono uppercase tracking-widest"
              id="fullscreen-search-input"
            />
          </div>
        </div>

        {searchQuery ? (
          <div className="space-y-8">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Matching tracks ({matchedSongs.length})</h2>
              {matchedSongs.length === 0 ? (
                <p className="text-gray-400 text-xs font-mono">No matched tracks.</p>
              ) : (
                <div className="space-y-1 bg-[#070707] p-2 border border-white/10">
                  {matchedSongs.slice(0, 15).map((song) => {
                    const pl = playlists.find(p => p.id === song.playlistId) || playlists[0];
                    return (
                      <div 
                        key={song.id}
                        onClick={() => playSong(song, pl)}
                        className="flex items-center justify-between p-3.5 hover:bg-white/5 cursor-pointer transition group"
                      >
                        <div className="flex items-center min-w-0">
                          <div className={`w-10 h-10 bg-gradient-to-tr ${pl.coverGradient} flex items-center justify-center shrink-0 border border-white/10`}>
                            <ListMusic className="w-4 h-4 text-white/50" />
                          </div>
                          <div className="ml-4 min-w-0">
                            <p className="text-sm font-bold truncate group-hover:text-[#1DB954]">{song.title}</p>
                            <p className="text-xs text-gray-400 truncate">{song.artist} • <span className="text-gray-500 font-mono text-[10px]">{pl.name}</span></p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500 font-mono pr-2">{song.duration}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Matching Playlists ({filteredPlaylists.length})</h2>
              {filteredPlaylists.length === 0 ? (
                <p className="text-gray-400 text-xs font-mono">No matching playlists found.</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {filteredPlaylists.slice(0, 8).map(pl => (
                    <div 
                      key={pl.id}
                      onClick={() => setSelectedPlaylistId(pl.id)}
                      className="bg-[#070707] border border-white/10 p-4 hover:bg-white/5 transition cursor-pointer"
                    >
                      <div className={`aspect-square bg-gradient-to-tr ${pl.coverGradient} flex items-center justify-center border border-[#1DB954]/20`} />
                      <h4 className="font-bold text-xs mt-3 truncate">{pl.name}</h4>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Browse Genres</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                { name: "Lofi Cafe", color: "from-pink-600 to-purple-800" },
                { name: "Synthwave", color: "from-blue-600 to-fuchsia-800" },
                { name: "Deep Focus", color: "from-teal-600 to-emerald-800" },
                { name: "Jazz Moods", color: "from-amber-600 to-yellow-800" },
                { name: "Classical", color: "from-zinc-700 to-neutral-900" },
                { name: "Zen/Ambient", color: "from-emerald-500 to-teal-700" },
                { name: "Heavy Workout", color: "from-rose-600 to-red-800" },
                { name: "Indie Pop", color: "from-violet-600 to-indigo-800" }
              ].map((genre, idx) => (
                <div
                  key={idx}
                  onClick={() => { setFilterCategory("All"); setSearchQuery(genre.name.split("/")[0]); }}
                  className={`h-24 bg-gradient-to-br ${genre.color} p-4 cursor-pointer hover:border-white transition-all relative overflow-hidden border border-white/5`}
                >
                  <span className="font-bold text-sm absolute top-3 left-3">{genre.name}</span>
                  <Disc className="w-16 h-16 text-white/10 absolute -right-4 -bottom-4 transform rotate-12" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 5. LIBRARY VIEW TAB
  if (activeTab === "library") {
    return (
      <div className="flex-1 bg-[#030303] overflow-y-auto pb-above-player text-white p-6 md:p-10" id="main-view-library">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Your Library</h1>
        <p className="text-gray-400 text-xs md:text-sm mb-8 uppercase tracking-wider font-mono">Bespoke audio rotations & installer settings dashboard.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-[#070707] border border-white/10 p-6 flex flex-col justify-between min-h-[200px]">
            <div className="w-10 h-10 border border-white/20 bg-white/5 flex items-center justify-center">
              <User className="text-[#1DB954] w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-lg">Standard Developer Profile</p>
              <p className="text-xs text-neutral-400 mt-1 font-mono uppercase tracking-wider">Subscriber Member</p>
            </div>
          </div>

          <div className="bg-[#070707] border border-white/10 p-6 flex flex-col justify-between min-h-[200px]">
            <span className="text-[10px] font-bold text-[#1DB954] bg-[#1DB954]/10 px-2 py-1 select-none border border-[#1DB954]/20 w-fit font-mono tracking-widest uppercase">AUDIO ENGINE STATUS</span>
            <div className="space-y-1 mt-4">
              <p className="text-xs text-gray-500 font-mono">TOTAL CHANNELS ACTIVE:</p>
              <p className="text-xl font-bold font-mono">20 ROTATIONS</p>
              <p className="text-xs text-gray-400 mt-1 font-mono">100+ REALTIME STREAMS PRELOADED</p>
            </div>
          </div>

          <div className="bg-[#070707] border border-white/10 p-6 flex flex-col justify-between min-h-[200px]">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-[#1DB954] bg-[#1DB954]/10 px-2.5 py-1 border border-[#1DB954]/15 font-mono tracking-widest uppercase">React Native Native build</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954]"></span>
            </div>
            <div className="space-y-1.5 mt-4">
              <p className="text-xs text-gray-400 font-mono uppercase">Local Deploy guide:</p>
              <button 
                onClick={() => setActiveTab("guide")}
                className="w-full text-center py-2.5 bg-[#1DB954] text-black font-semibold text-[10px] tracking-widest uppercase hover:bg-[#1ed760] transition"
              >
                Access Instruction Panel
              </button>
            </div>
          </div>

        </div>

        {/* Favorite Playlist Row */}
        <div className="mt-10">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Saved Playlists</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {playlists.slice(0, 4).map(pl => (
              <div 
                key={pl.id}
                onClick={() => setSelectedPlaylistId(pl.id)}
                className="bg-[#070707] border border-white/10 p-4 hover:bg-white/5 transition flex items-center gap-4 cursor-pointer"
              >
                <div className={`w-10 h-10 bg-gradient-to-tr ${pl.coverGradient} shrink-0 border border-white/10`} />
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate">{pl.name}</p>
                  <p className="text-[9px] text-gray-500 mt-0.5 uppercase tracking-widest font-mono font-bold">{pl.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    );
  }

  return null;
};
