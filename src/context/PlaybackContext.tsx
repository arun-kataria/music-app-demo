import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { Song, Playlist } from "../types";
import { PLAYLISTS } from "../data";

interface PlaybackContextType {
  currentSong: Song | null;
  currentPlaylist: Playlist | null;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  progress: number; // 0 to 100
  currentTime: number; // seconds
  duration: number; // seconds
  playlists: Playlist[];
  selectedPlaylistId: string | null;
  searchQuery: string;
  activeTab: "home" | "search" | "library" | "guide";
  shuffle: boolean;
  repeat: boolean;
  setSelectedPlaylistId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setActiveTab: (tab: "home" | "search" | "library" | "guide") => void;
  setShuffle: (shuffle: boolean) => void;
  setRepeat: (repeat: boolean) => void;
  setMuted: (muted: boolean) => void;
  playSong: (song: Song, playlist: Playlist) => void;
  togglePlay: () => void;
  setVolume: (v: number) => void;
  seek: (percent: number) => void;
  nextSong: () => void;
  prevSong: () => void;
}

const PlaybackContext = createContext<PlaybackContextType | undefined>(undefined);

export const PlaybackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [currentPlaylist, setCurrentPlaylist] = useState<Playlist | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"home" | "search" | "library" | "guide">("home");
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio element once
  useEffect(() => {
    audioRef.current = new Audio();
    
    // Set initial volume
    audioRef.current.volume = volume;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Sync state with audio element events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      if (repeat) {
        audio.currentTime = 0;
        audio.play().catch(() => setIsPlaying(false));
      } else {
        nextSong();
      }
    };

    const handleCanPlay = () => {
      if (isPlaying) {
        audio.play().catch((err) => {
          console.warn("Audio play blocked by browser sandbox:", err);
          setIsPlaying(false);
        });
      }
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("canplay", handleCanPlay);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("canplay", handleCanPlay);
    };
  }, [currentSong, isPlaying, shuffle, repeat, currentPlaylist]);

  // Handle source changes separately
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    audio.src = currentSong.url;
    audio.load();

    if (isPlaying) {
      audio.play().catch((err) => {
        console.warn("Playback failed:", err);
        setIsPlaying(false);
      });
    }
  }, [currentSong]);

  // Handle Play/Pause transitions
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    if (isPlaying) {
      audio.play().catch((err) => {
        console.warn("Play interaction failed:", err);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  // Volume & Mute Sync
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const playSong = (song: Song, playlist: Playlist) => {
    setCurrentSong(song);
    setCurrentPlaylist(playlist);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (!currentSong && PLAYLISTS.length > 0) {
      // Auto-start first song of first playlist if nothing is loaded
      const defaultPlaylist = PLAYLISTS[0];
      if (defaultPlaylist.songs.length > 0) {
        playSong(defaultPlaylist.songs[0], defaultPlaylist);
        return;
      }
    }
    setIsPlaying((prev) => !prev);
  };

  const setVolume = (v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    if (clamped > 0) {
      setIsMuted(false);
    }
  };

  const setMuted = (muted: boolean) => {
    setIsMuted(muted);
  };

  const seek = (percent: number) => {
    if (audioRef.current && duration > 0) {
      const targetTime = (percent / 100) * duration;
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const nextSong = () => {
    if (!currentPlaylist || !currentSong) return;

    const songs = currentPlaylist.songs;
    const currentIndex = songs.findIndex((s) => s.id === currentSong.id);

    if (shuffle) {
      const randomIndex = Math.floor(Math.random() * songs.length);
      playSong(songs[randomIndex], currentPlaylist);
    } else {
      const nextIndex = (currentIndex + 1) % songs.length;
      playSong(songs[nextIndex], currentPlaylist);
    }
  };

  const prevSong = () => {
    if (!currentPlaylist || !currentSong) return;

    const songs = currentPlaylist.songs;
    const currentIndex = songs.findIndex((s) => s.id === currentSong.id);

    if (currentTime > 3) {
      // Restart current song if played > 3 seconds
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        setCurrentTime(0);
      }
    } else {
      const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
      playSong(songs[prevIndex], currentPlaylist);
    }
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <PlaybackContext.Provider
      value={{
        currentSong,
        currentPlaylist,
        isPlaying,
        isMuted,
        volume,
        progress,
        currentTime,
        duration,
        playlists: PLAYLISTS,
        selectedPlaylistId,
        searchQuery,
        activeTab,
        shuffle,
        repeat,
        setSelectedPlaylistId,
        setSearchQuery,
        setActiveTab,
        setShuffle,
        setRepeat,
        setMuted,
        playSong,
        togglePlay,
        setVolume,
        seek,
        nextSong,
        prevSong,
      }}
    >
      {children}
    </PlaybackContext.Provider>
  );
};

export const usePlayback = () => {
  const context = useContext(PlaybackContext);
  if (!context) {
    throw new Error("usePlayback must be used within a PlaybackProvider");
  }
  return context;
};
