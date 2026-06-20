export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string; // "m:ss"
  url: string;
  playlistId: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverGradient: string; // Tailwind gradient classes
  iconName: string;
  songs: Song[];
  category: "For You" | "Chill" | "Focus" | "Energy" | "Mood";
}
