import React, { useRef, useState, useEffect } from "react";
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  Repeat, 
  Shuffle, 
  Heart, 
  ListMusic, 
  Maximize2,
  Tv
} from "lucide-react";
import { usePlayback } from "../context/PlaybackContext";

export const Player: React.FC = () => {
  const {
    currentSong,
    currentPlaylist,
    isPlaying,
    isMuted,
    volume,
    progress,
    currentTime,
    duration,
    shuffle,
    repeat,
    togglePlay,
    setVolume,
    setMuted,
    seek,
    nextSong,
    prevSong,
    setShuffle,
    setRepeat
  } = usePlayback();

  const [localVolume, setLocalVolume] = useState(volume * 100);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragProgress, setDragProgress] = useState(0);

  // Sync internal volume slider with playback context state
  useEffect(() => {
    setLocalVolume(isMuted ? 0 : volume * 100);
  }, [volume, isMuted]);

  // Sync state with incoming playback progress when not dragging
  useEffect(() => {
    if (!isDragging) {
      setDragProgress(progress);
    }
  }, [progress, isDragging]);

  // Keyboard arrow scrubbing for left/right seeking
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid firing shortcuts when user is inside input fields (like typing a search)
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") {
        return;
      }
      if (!currentSong || duration <= 0) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        const targetPercent = Math.min(100, ((currentTime + 10) / duration) * 100);
        seek(targetPercent);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const targetPercent = Math.max(0, ((currentTime - 10) / duration) * 100);
        seek(targetPercent);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentTime, duration, seek, currentSong]);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setLocalVolume(val);
    setVolume(val / 100);
    if (val === 0) {
      setMuted(true);
    } else {
      setMuted(false);
    }
  };

  const handleToggleMute = () => {
    setMuted(!isMuted);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setDragProgress(val);
    if (!isDragging) {
      seek(val);
    }
  };

  const handleProgressMouseDown = () => {
    setIsDragging(true);
    setDragProgress(progress);
  };

  const handleProgressMouseUp = () => {
    setIsDragging(false);
    seek(dragProgress);
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs === Infinity) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const displayedProgress = isDragging ? dragProgress : progress;
  const displayedTime = isDragging ? (dragProgress / 100) * duration : currentTime;

  // Skip rendering a functional block when nothing is queued.
  if (!currentSong) {
    return (
      <div className="player-float h-[4.25rem] md:h-20 text-gray-500 flex items-center justify-center text-[10px] md:text-xs tracking-widest uppercase font-mono px-4" id="spotify-player-empty">
        <DiscPulsar isRunning={false} />
        <span className="ml-3 select-none truncate">No Track Selected. Select any song or press Play on playlists.</span>
      </div>
    );
  }

  return (
    <div className="player-float min-h-[4.75rem] md:h-20 text-white flex flex-col md:flex-row items-center justify-between px-3 md:px-6 py-2.5 md:py-0 select-none z-50 relative" id="spotify-player-active">
      
      {/* Mobile progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-neutral-800 md:hidden overflow-visible rounded-t-2xl" id="mobile-timeline-scrub-box">
        <input
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={displayedProgress}
          onChange={handleProgressChange}
          onMouseDown={handleProgressMouseDown}
          onMouseUp={handleProgressMouseUp}
          onTouchStart={handleProgressMouseDown}
          onTouchEnd={handleProgressMouseUp}
          className="absolute -top-3 left-0 w-full h-7 opacity-0 cursor-pointer z-40"
          id="player-timeline-slider-mobile"
        />
        <div 
          className="absolute top-0 left-0 h-full bg-[#1DB954] rounded-tl-2xl" 
          style={{ width: `${displayedProgress}%` }}
        ></div>
      </div>

      {/* MOBILE: track info + transport controls in one row */}
      <div className="flex md:hidden w-full items-center gap-2 pt-0.5" id="player-mobile-row">
        <div className="flex items-center min-w-0 flex-1">
          <div className={`w-10 h-10 bg-gradient-to-tr ${currentPlaylist?.coverGradient || "from-neutral-850 to-neutral-900"} flex items-center justify-center shrink-0 border border-white/10 relative rounded-sm`}>
            {isPlaying ? (
              <span className="absolute inset-0 bg-black/10 flex items-center justify-center">
                <span className="flex items-end gap-[2px] h-3">
                  <span className="w-[2px] bg-[#1DB954] animate-bar-jump-1 h-2"></span>
                  <span className="w-[2px] bg-[#1DB954] animate-bar-jump-2 h-3"></span>
                  <span className="w-[2px] bg-[#1DB954] block h-1.5"></span>
                </span>
              </span>
            ) : null}
            <ListMusic className="w-4 h-4 text-neutral-400" />
          </div>
          <div className="ml-2.5 min-w-0 flex-1">
            <p className="text-xs font-bold truncate text-white" title={currentSong.title}>
              {currentSong.title}
            </p>
            <p className="text-[10px] text-gray-400 truncate" title={currentSong.artist}>
              {currentSong.artist}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-0.5 shrink-0" id="player-mobile-controls">
          <button
            onClick={prevSong}
            className="p-2 text-gray-300 active:text-white transition active:scale-95"
            title="Previous"
            id="btn-prev-mobile"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>

          <button
            onClick={togglePlay}
            className="p-2 bg-[#1DB954] hover:bg-[#1ed760] text-black rounded-full shadow transition active:scale-90"
            title={isPlaying ? "Pause" : "Play"}
            id="btn-play-pause-mobile"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-[1px]" />}
          </button>

          <button
            onClick={nextSong}
            className="p-2 text-gray-300 active:text-white transition active:scale-95"
            title="Next"
            id="btn-next-mobile"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>

      {/* DESKTOP: track details */}
      <div className="hidden md:flex items-center justify-between w-1/3 min-w-0" id="player-track-info-panel">
        <div className="flex items-center min-w-0">
          <div className={`w-12 h-12 bg-gradient-to-tr ${currentPlaylist?.coverGradient || "from-neutral-850 to-neutral-900"} flex items-center justify-center shrink-0 border border-white/10 relative`}>
            {isPlaying ? (
              <span className="absolute inset-0 bg-black/10 flex items-center justify-center">
                <span className="flex items-end gap-[2px] h-4">
                  <span className="w-[3px] bg-[#1DB954] animate-bar-jump-1 h-3"></span>
                  <span className="w-[3px] bg-[#1DB954] animate-bar-jump-2 h-4"></span>
                  <span className="w-[3px] bg-[#1DB954] block h-2"></span>
                </span>
              </span>
            ) : null}
            <ListMusic className="w-5 h-5 text-neutral-400" />
          </div>
          
          <div className="ml-4 min-w-0 pr-2">
            <p className="text-sm font-bold truncate text-white hover:underline cursor-pointer" title={currentSong.title}>
              {currentSong.title}
            </p>
            <p className="text-xs text-gray-400 truncate hover:underline hover:text-white cursor-pointer" title={currentSong.artist}>
              {currentSong.artist}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsLiked(!isLiked)} 
            className={`p-2 transition ${isLiked ? "text-[#1DB954] scale-105" : "text-gray-400 hover:text-white"}`}
            title={isLiked ? "Remove from Library" : "Save to Liked Songs"}
            id="btn-player-like"
          >
            <Heart className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>

      {/* DESKTOP: transport controls & timeline */}
      <div className="hidden md:flex flex-col items-center w-1/3" id="player-media-controls-deck">
        <div className="flex items-center gap-5">
          <button
            onClick={() => setShuffle(!shuffle)}
            className={`p-1.5 transition ${shuffle ? "text-[#1DB954] hover:text-[#1ed760]" : "text-gray-500 hover:text-white"}`}
            title="Shuffle modes"
            id="btn-shuffle"
          >
            <Shuffle className="w-4 h-4" />
          </button>

          <button
            onClick={prevSong}
            className="p-1.5 text-gray-400 hover:text-white transition active:scale-95"
            title="Previous"
            id="btn-prev"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>

          <button
            onClick={togglePlay}
            className="p-2.5 bg-[#1DB954] hover:bg-[#1ed760] text-black shadow transition transform duration-150 active:scale-90"
            title={isPlaying ? "Pause" : "Play"}
            id="btn-play-pause-deck"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-[1px]" />}
          </button>

          <button
            onClick={nextSong}
            className="p-1.5 text-gray-400 hover:text-white transition active:scale-95"
            title="Next"
            id="btn-next"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>

          <button
            onClick={() => setRepeat(!repeat)}
            className={`p-1.5 transition ${repeat ? "text-[#1DB954] hover:text-[#1ed760]" : "text-gray-500 hover:text-white"}`}
            title="Repeat track"
            id="btn-repeat"
          >
            <Repeat className="w-4 h-4" />
          </button>
        </div>

        {/* Scrubbing timeline */}
        <div className="hidden md:flex items-center gap-3 w-full mt-1.5 text-xs text-neutral-400">
          <span className="w-8 text-right font-mono select-none">{formatTime(displayedTime)}</span>
          <div className="relative flex-grow flex items-center group">
            <input
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={displayedProgress}
              onChange={handleProgressChange}
              onMouseDown={handleProgressMouseDown}
              onMouseUp={handleProgressMouseUp}
              onTouchStart={handleProgressMouseDown}
              onTouchEnd={handleProgressMouseUp}
              className="w-full h-1 bg-neutral-800 rounded-none appearance-none cursor-pointer accent-[#1DB954] outline-none transition"
              id="player-timeline-slider"
            />
            {/* Custom filled indicator track underneath custom input slider */}
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[#1DB954] pointer-events-none" 
              style={{ width: `${displayedProgress}%` }}
            ></div>
          </div>
          <span className="w-8 text-left font-mono select-none">{formatTime(duration)}</span>
        </div>
      </div>

      {/* VOLUME AND EXTRA UTILITIES BLOCK */}
      <div className="hidden md:flex items-center justify-end w-1/3 gap-3" id="player-volume-sliders-rack">
        <button 
          className="text-gray-400 hover:text-white p-1 transition" 
          title="Track lyrics panel"
          id="btn-lyrics"
        >
          <Tv className="w-4 h-4" />
        </button>
        <button 
          className="text-gray-400 hover:text-white p-1 transition" 
          title="Full visualizer layout"
          id="btn-fullscreen-toggle"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Volume controls */}
        <div className="flex items-center gap-2 group ml-2 font-mono">
          <button 
            onClick={handleToggleMute} 
            className="text-gray-400 hover:text-white p-1.5 transition"
            title={isMuted ? "Unmute" : "Mute"}
            id="btn-volume-icon"
          >
            {isMuted || localVolume === 0 ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5 text-[#1DB954]" />}
          </button>
          
          <div className="relative w-24 flex items-center">
            <input
              type="range"
              min="0"
              max="100"
              value={localVolume}
              onChange={handleVolumeChange}
              className="w-full h-1 bg-neutral-800 rounded-none appearance-none cursor-pointer accent-[#1DB954] outline-none transition"
              id="player-volume-slider"
            />
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[#1DB954] pointer-events-none" 
              style={{ width: `${localVolume}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Micro components
const DiscPulsar: React.FC<{ isRunning: boolean }> = ({ isRunning }) => (
  <div className="relative flex h-3 w-3 select-none">
    {isRunning && (
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
    )}
    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
  </div>
);
