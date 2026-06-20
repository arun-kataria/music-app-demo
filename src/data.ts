import { Playlist, Song } from "./types";

// Stable direct audio streams from public tests
const audioUrls = [
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
];

const getAudioUrl = (index: number) => {
  return audioUrls[index % audioUrls.length];
};

// We will construct 20 playlists, each containing 5-8 songs.
export const PLAYLISTS: Playlist[] = [
  {
    id: "pl-1",
    name: "Lofi Study Beats",
    description: "Relaxing lo-fi beats to keep you focused and calm while studying.",
    coverGradient: "from-purple-900 via-indigo-950 to-slate-950",
    iconName: "Compass",
    category: "Chill",
    songs: [
      { id: "s-1-1", title: "Midnight Coffee", artist: "Chill Hop Collective", album: "Cozy Cafes", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-1" },
      { id: "s-1-2", title: "Study Companion", artist: "Lofi Dreamer", album: "Library Sessions", duration: "7:05", url: getAudioUrl(1), playlistId: "pl-1" },
      { id: "s-1-3", title: "Soft Rain & Keys", artist: "Rainy Day Club", album: "Window Seat", duration: "5:44", url: getAudioUrl(2), playlistId: "pl-1" },
      { id: "s-1-4", title: "Dreamy Transit", artist: "Metro Beats", album: "Late Night Commute", duration: "6:33", url: getAudioUrl(3), playlistId: "pl-1" },
      { id: "s-1-5", title: "Desk Lamp Glow", artist: "Sleepy Head", album: "Dorm Essentials", duration: "8:10", url: getAudioUrl(4), playlistId: "pl-1" }
    ]
  },
  {
    id: "pl-2",
    name: "Synthwave Highway",
    description: "80s retro-futuristic synth lines for driving under city light grids.",
    coverGradient: "from-pink-900 via-purple-950 to-slate-950",
    iconName: "Zap",
    category: "Energy",
    songs: [
      { id: "s-2-1", title: "Laser Target Grid", artist: "Outrun 1984", album: "Cyber Cruise", duration: "7:05", url: getAudioUrl(1), playlistId: "pl-2" },
      { id: "s-2-2", title: "Neon Speed Limits", artist: "Retro Blade", album: "Future Analog", duration: "5:44", url: getAudioUrl(2), playlistId: "pl-2" },
      { id: "s-2-3", title: "Grid Walker", artist: "VHS Legacy", album: "Static Screens", duration: "6:33", url: getAudioUrl(3), playlistId: "pl-2" },
      { id: "s-2-4", title: "Sunset Horizon", artist: "Drive Synth", album: "Overdrive", duration: "8:10", url: getAudioUrl(4), playlistId: "pl-2" }
    ]
  },
  {
    id: "pl-3",
    name: "Deep Focus",
    description: "Sustained ambient synthesizer paths designed for optimal focus.",
    coverGradient: "from-cyan-900 via-teal-950 to-slate-950",
    iconName: "Tv",
    category: "Focus",
    songs: [
      { id: "s-3-1", title: "Quantum Computing", artist: "Neural Wave", album: "Deep Mindscape", duration: "5:44", url: getAudioUrl(2), playlistId: "pl-3" },
      { id: "s-3-2", title: "Infinite Loop", artist: "The Flow State", album: "Monolithic Mind", duration: "6:33", url: getAudioUrl(3), playlistId: "pl-3" },
      { id: "s-3-3", title: "Information Flow", artist: "Silicon Valley", album: "Memory Buffer", duration: "8:10", url: getAudioUrl(4), playlistId: "pl-3" },
      { id: "s-3-4", title: "Subnet Calm", artist: "Ethernet Zen", album: "Ping Times", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-3" }
    ]
  },
  {
    id: "pl-4",
    name: "Jazz Cafe",
    description: "Classic jazz elements custom-paired for late afternoon relaxing.",
    coverGradient: "from-amber-950 via-stone-900 to-slate-950",
    iconName: "Music",
    category: "Chill",
    songs: [
      { id: "s-4-1", title: "Afternoon Espresso", artist: "The Lounge Trio", album: "Mellow Roasts", duration: "6:33", url: getAudioUrl(3), playlistId: "pl-4" },
      { id: "s-4-2", title: "Crescent Moon Street", artist: "Saxophone Shadows", album: "City Moods", duration: "8:10", url: getAudioUrl(4), playlistId: "pl-4" },
      { id: "s-4-3", title: "Dimmed Chandeliers", artist: "Grand Piano Trio", album: "After Midnight", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-4" },
      { id: "s-4-4", title: "Slow Swing Alley", artist: "Vantage Point Jazz", album: "The Corner Table", duration: "7:05", url: getAudioUrl(1), playlistId: "pl-4" }
    ]
  },
  {
    id: "pl-5",
    name: "Classical Essentials",
    description: "Orchestral and solo masterpieces to ease the tension of the day.",
    coverGradient: "from-emerald-950 via-zinc-900 to-slate-950",
    iconName: "BookOpen",
    category: "Focus",
    songs: [
      { id: "s-5-1", title: "Moonlight Sonata (Reimagined)", artist: "Amadeus Club", album: "Classical Keys", duration: "8:10", url: getAudioUrl(4), playlistId: "pl-5" },
      { id: "s-5-2", title: "Sarabande Movement", artist: "The Baroque Guild", album: "Echoes of Versailles", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-5" },
      { id: "s-5-3", title: "Starlight Prelude", artist: "Symphonic Echoes", album: "Nocturne Solos", duration: "7:05", url: getAudioUrl(1), playlistId: "pl-5" },
      { id: "s-5-4", title: "Nocturnal Waltz", artist: "Chopin Circle", album: "Velvet Recitals", duration: "5:44", url: getAudioUrl(2), playlistId: "pl-5" }
    ]
  },
  {
    id: "pl-6",
    name: "Zen Garden",
    description: "Calm flute, crystalline textures, and natural micro-ambience.",
    coverGradient: "from-green-950 via-teal-950 to-slate-950",
    iconName: "Leaf",
    category: "Mood",
    songs: [
      { id: "s-6-1", title: "Bamboo Whispers", artist: "Ancient Flutes", album: "Quiet Waters", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-6" },
      { id: "s-6-2", title: "Moss Bath", artist: "Naturescapes", album: "Hidden Glade", duration: "7:05", url: getAudioUrl(1), playlistId: "pl-6" },
      { id: "s-6-3", title: "Floating Lotus", artist: "Sitar & Mist", album: "Reflecting Pool", duration: "5:44", url: getAudioUrl(2), playlistId: "pl-6" },
      { id: "s-6-4", title: "Morning Dewdrops", artist: "Harp Spirit", album: "First Light", duration: "6:33", url: getAudioUrl(3), playlistId: "pl-6" }
    ]
  },
  {
    id: "pl-7",
    name: "Midnight Melancholy",
    description: "For the quiet hours of introspection and comforting deep thoughts.",
    coverGradient: "from-indigo-950 via-purple-950 to-slate-950",
    iconName: "Moon",
    category: "Mood",
    songs: [
      { id: "s-7-1", title: "Rain Against Glass", artist: "Sleeper Agent", album: "Insomnia Diaries", duration: "7:05", url: getAudioUrl(1), playlistId: "pl-7" },
      { id: "s-7-2", title: "Distant Train Horn", artist: "The Ambient Echo", album: "Night Call", duration: "5:44", url: getAudioUrl(2), playlistId: "pl-7" },
      { id: "s-7-3", title: "Warm Fog Glow", artist: "Post-Streetlight", album: "Empty Intersections", duration: "6:33", url: getAudioUrl(3), playlistId: "pl-7" },
      { id: "s-7-4", title: "Under the Blanket", artist: "Cozy Static", album: "Soft Distortions", duration: "8:10", url: getAudioUrl(4), playlistId: "pl-7" }
    ]
  },
  {
    id: "pl-8",
    name: "Power Workout",
    description: "High-octane electronic synthetic basslines to push through limits.",
    coverGradient: "from-red-950 via-zinc-900 to-slate-950",
    iconName: "Dumbbell",
    category: "Energy",
    songs: [
      { id: "s-8-1", title: "Hyperdrive Pulse", artist: "Velocity Elite", album: "Active Zones", duration: "5:44", url: getAudioUrl(2), playlistId: "pl-8" },
      { id: "s-8-2", title: "Maximum Threshold", artist: "Adrenaline Surge", album: "Anabolic Waves", duration: "6:33", url: getAudioUrl(3), playlistId: "pl-8" },
      { id: "s-8-3", title: "Iron Core Rhythm", artist: "Power Grid", album: "Gym Radio", duration: "8:10", url: getAudioUrl(4), playlistId: "pl-8" },
      { id: "s-8-4", title: "Ascending Climb", artist: "Altitude Runner", album: "Sprint Finish", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-8" }
    ]
  },
  {
    id: "pl-9",
    name: "Indie Acoustic",
    description: "Sweet vocal echoes and intimate acoustic strings to melt down the days.",
    coverGradient: "from-yellow-950 via-amber-950 to-slate-950",
    iconName: "Heart",
    category: "For You",
    songs: [
      { id: "s-9-1", title: "Pine Cabin Porch", artist: "The Woodswriter", album: "Folk Diaries", duration: "6:33", url: getAudioUrl(3), playlistId: "pl-9" },
      { id: "s-9-2", title: "Overcast Sky", artist: "Mist & Strings", album: "Hummingbird", duration: "8:10", url: getAudioUrl(4), playlistId: "pl-9" },
      { id: "s-9-3", title: "Campfire Whispers", artist: "Canyon Folk", album: "Wander Trails", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-9" },
      { id: "s-9-4", title: "Golden hour Waltz", artist: "Sundance Kid", album: "August Dusk", duration: "7:05", url: getAudioUrl(1), playlistId: "pl-9" }
    ]
  },
  {
    id: "pl-10",
    name: "Cyberpunk City",
    description: "Technological neon grids, deep modular synthesis and digital rain.",
    coverGradient: "from-violet-950 via-fuchsia-950 to-slate-950",
    iconName: "Terminal",
    category: "Energy",
    songs: [
      { id: "s-10-1", title: "Neon Slums", artist: "Netrunner Corp", album: "Data Leak", duration: "8:10", url: getAudioUrl(4), playlistId: "pl-10" },
      { id: "s-10-2", title: "Carbon Fiber Rain", artist: "Synthetic Raincoat", album: "Wet Circuits", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-10" },
      { id: "s-10-3", title: "AI Consciousness", artist: "Ghost In Shell", album: "Neural Core", duration: "7:05", url: getAudioUrl(1), playlistId: "pl-10" },
      { id: "s-10-4", title: "Hacker Protocol", artist: "Command Line", album: "Root Access", duration: "5:44", url: getAudioUrl(2), playlistId: "pl-10" }
    ]
  },
  {
    id: "pl-11",
    name: "Ocean Waves",
    description: "Healing marine elements layered with binaural textures and deep synths.",
    coverGradient: "from-blue-950 via-cyan-950 to-slate-950",
    iconName: "Wind",
    category: "Chill",
    songs: [
      { id: "s-11-1", title: "Abyssal Plain", artist: "Deep Dive Audio", album: "Challenger Deep", duration: "6:12", url: getAudioUrl(5), playlistId: "pl-11" },
      { id: "s-11-2", title: "Salty Mist", artist: "Coastal Breeze", album: "Tidepools", duration: "7:18", url: getAudioUrl(6), playlistId: "pl-11" },
      { id: "s-11-3", title: "Coral Dream", artist: "Marine Ambient", album: "Reef Life", duration: "5:02", url: getAudioUrl(7), playlistId: "pl-11" },
      { id: "s-11-4", title: "Dolphin Flight", artist: "Oceanic Waves", album: "Pelagic Drift", duration: "6:42", url: getAudioUrl(8), playlistId: "pl-11" }
    ]
  },
  {
    id: "pl-12",
    name: "Coffeehouse Chill",
    description: "Relaxed folk pop and lounge acoustic tunes for a busy afternoon break.",
    coverGradient: "from-stone-800 via-orange-950 to-slate-950",
    iconName: "Coffee",
    category: "For You",
    songs: [
      { id: "s-12-1", title: "Roasted Vanilla", artist: "Lounge Acoustica", album: "French Press", duration: "7:18", url: getAudioUrl(6), playlistId: "pl-12" },
      { id: "s-12-2", title: "Steaming Mug", artist: "The Cozy Vibe", album: "Chai Spices", duration: "5:02", url: getAudioUrl(7), playlistId: "pl-12" },
      { id: "s-12-3", title: "Rainy Glass Pane", artist: "Mellow Acoustic", album: "Sidewalk Cafe", duration: "6:42", url: getAudioUrl(8), playlistId: "pl-12" },
      { id: "s-12-4", title: "Cinnamon Swirl", artist: "Guitarist Journeys", album: "Sweet Crumb", duration: "5:55", url: getAudioUrl(9), playlistId: "pl-12" }
    ]
  },
  {
    id: "pl-13",
    name: "Melodic Techno",
    description: "Progressive transitions, modular bass patterns, and mesmerizing build-ups.",
    coverGradient: "from-indigo-950 via-slate-900 to-slate-950",
    iconName: "Layers",
    category: "Energy",
    songs: [
      { id: "s-13-1", title: "Deep Inflection", artist: "Berlin Connection", album: "Strobe Club", duration: "5:02", url: getAudioUrl(7), playlistId: "pl-13" },
      { id: "s-13-2", title: "Pulsar Signal", artist: "Nova Tech", album: "Stellar Radio", duration: "6:42", url: getAudioUrl(8), playlistId: "pl-13" },
      { id: "s-13-3", title: "Oscillator Sweep", artist: "Sine Wave Society", album: "Synthesized", duration: "5:55", url: getAudioUrl(9), playlistId: "pl-13" },
      { id: "s-13-4", title: "Voltage Controlled", artist: "Modular System", album: "Patch Cables", duration: "7:24", url: getAudioUrl(10), playlistId: "pl-13" }
    ]
  },
  {
    id: "pl-14",
    name: "Astral Voyage",
    description: "Deep space cinematic atmospheric synthscapes. Weightless and warm.",
    coverGradient: "from-sky-950 via-slate-900 to-slate-950",
    iconName: "Sparkles",
    category: "Focus",
    songs: [
      { id: "s-14-1", title: "Milky Way Drift", artist: "Solar Winds", album: "Galactic Center", duration: "6:42", url: getAudioUrl(8), playlistId: "pl-14" },
      { id: "s-14-2", title: "Event Horizon", artist: "Black Hole Ensemble", album: "Singularity", duration: "5:55", url: getAudioUrl(9), playlistId: "pl-14" },
      { id: "s-14-3", title: "Nebula Core", artist: "Cosmic Glow", album: "Interstellar dust", duration: "7:24", url: getAudioUrl(10), playlistId: "pl-14" },
      { id: "s-14-4", title: "Andromeda Gaze", artist: "Stargazer Club", album: "Deep Telescope", duration: "6:31", url: getAudioUrl(11), playlistId: "pl-14" }
    ]
  },
  {
    id: "pl-15",
    name: "Autumn Leaves",
    description: "Melancholic acoustic guitar solos and warm timber recordings.",
    coverGradient: "from-orange-950 via-yellow-950 to-slate-950",
    iconName: "Sun",
    category: "Mood",
    songs: [
      { id: "s-15-1", title: "Deciduous", artist: "Foliage Master", album: "Fallen Leaves", duration: "5:55", url: getAudioUrl(9), playlistId: "pl-15" },
      { id: "s-15-2", title: "October Sunset", artist: "Harvest Time", album: "Amber Warmth", duration: "7:24", url: getAudioUrl(10), playlistId: "pl-15" },
      { id: "s-15-3", title: "Maple Twig", artist: "Forest Acoustic", album: "Shedding Woods", duration: "6:31", url: getAudioUrl(11), playlistId: "pl-15" },
      { id: "s-15-4", title: "Golden Frost", artist: "Chilled Strings", album: "Crisp Air", duration: "8:05", url: getAudioUrl(12), playlistId: "pl-15" }
    ]
  },
  {
    id: "pl-16",
    name: "Coding Flow",
    description: "Instrumental, high-productivity repetitive electronic beats for builders.",
    coverGradient: "from-emerald-950 via-teal-950 to-slate-950",
    iconName: "Code",
    category: "Focus",
    songs: [
      { id: "s-16-1", title: "Recursive Function", artist: "Algorhythm", album: "Build Succeeds", duration: "7:24", url: getAudioUrl(10), playlistId: "pl-16" },
      { id: "s-16-2", title: "Vim Commands", artist: "Dotfiles", album: "Terminal Velocity", duration: "6:31", url: getAudioUrl(11), playlistId: "pl-16" },
      { id: "s-16-3", title: "Stack Overflow", artist: "NullPointer", album: "Runtime Exceptions", duration: "8:05", url: getAudioUrl(12), playlistId: "pl-16" },
      { id: "s-16-4", title: "Git Push Origin", artist: "Deploy Script", album: "Continuous Sync", duration: "5:15", url: getAudioUrl(13), playlistId: "pl-16" }
    ]
  },
  {
    id: "pl-17",
    name: "Morning Motivation",
    description: "Bright acoustic and subtle rhythmic sounds to wake up your mind.",
    coverGradient: "from-amber-900 via-rose-950 to-slate-950",
    iconName: "Sunrise",
    category: "For You",
    songs: [
      { id: "s-17-1", title: "Sunbeam Ray", artist: "Sunrise Collective", album: "Dawn Rise", duration: "6:31", url: getAudioUrl(11), playlistId: "pl-17" },
      { id: "s-17-2", title: "First Coffee Cup", artist: "Brew Master", album: "Early Awakenings", duration: "8:05", url: getAudioUrl(12), playlistId: "pl-17" },
      { id: "s-17-3", title: "Stretch & Breathe", artist: "Prana Sounds", album: "Mind Yoga", duration: "5:15", url: getAudioUrl(13), playlistId: "pl-17" },
      { id: "s-17-4", title: "Daylight Ahead", artist: "Aero Guitar", album: "Acoustic Joy", duration: "6:58", url: getAudioUrl(14), playlistId: "pl-17" }
    ]
  },
  {
    id: "pl-18",
    name: "Rainy Day Coffee",
    description: "Beautiful clean jazz chords resting on a warm blanket of rain soundscapes.",
    coverGradient: "from-cyan-950 via-slate-900 to-slate-950",
    iconName: "CloudRain",
    category: "Chill",
    songs: [
      { id: "s-18-1", title: "Socks on Rug", artist: "The Cozy Lounge", album: "Hygge Melodies", duration: "8:05", url: getAudioUrl(12), playlistId: "pl-18" },
      { id: "s-18-2", title: "Mist and Steam", artist: "Lounge Beats", album: "Brewed Chords", duration: "5:15", url: getAudioUrl(13), playlistId: "pl-18" },
      { id: "s-18-3", title: "Asphalt Raindrops", artist: "Pluvio Phil", album: "Storm Shelters", duration: "6:58", url: getAudioUrl(14), playlistId: "pl-18" },
      { id: "s-18-4", title: "Teacup Heat", artist: "Cozy Piano", album: "Lofi Jazz", duration: "7:44", url: getAudioUrl(15), playlistId: "pl-18" }
    ]
  },
  {
    id: "pl-19",
    name: "Cinematic Wonders",
    description: "Immersive orchestral waves and atmospheric storytelling paths.",
    coverGradient: "from-red-950 via-purple-950 to-slate-950",
    iconName: "Film",
    category: "For You",
    songs: [
      { id: "s-19-1", title: "The Hero Journey", artist: "Orchestra of Wonders", album: "Epic Tales", duration: "5:15", url: getAudioUrl(13), playlistId: "pl-19" },
      { id: "s-19-2", title: "Lost Temple", artist: "Adventure Quintet", album: "Map Markers", duration: "6:58", url: getAudioUrl(14), playlistId: "pl-19" },
      { id: "s-19-3", title: "Forgotten Realm", artist: "Symphonica", album: "Eldritch Lore", duration: "7:44", url: getAudioUrl(15), playlistId: "pl-19" },
      { id: "s-19-4", title: "Rising Destiny", artist: "Epic Scores", album: "The Horizon Line", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-19" }
    ]
  },
  {
    id: "pl-20",
    name: "Euphoric Uplift",
    description: "Bright and happy tempos, progressive chord movements for positive vibes.",
    coverGradient: "from-yellow-900 via-rose-950 to-slate-950",
    iconName: "Smile",
    category: "Mood",
    songs: [
      { id: "s-20-1", title: "Sunny Fields", artist: "The Brightside Trio", album: "Radiance", duration: "6:58", url: getAudioUrl(14), playlistId: "pl-20" },
      { id: "s-20-2", title: "Chasing Shadows", artist: "Over the Moon", album: "Skyline Vistas", duration: "7:44", url: getAudioUrl(15), playlistId: "pl-20" },
      { id: "s-20-3", title: "Free Spirit", artist: "Gladdened Hearts", album: "Uplifted", duration: "6:12", url: getAudioUrl(0), playlistId: "pl-20" },
      { id: "s-20-4", title: "Infinite Summer", artist: "Sea Side", album: "Golden Hour Radio", duration: "7:05", url: getAudioUrl(1), playlistId: "pl-20" }
    ]
  },
];
