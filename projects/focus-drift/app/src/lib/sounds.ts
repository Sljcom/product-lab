import type { Sound, SoundCategory } from "@/types";

export const SOUND_CATALOG: Sound[] = [
  { id: "rain", name: "Rain", description: "Steady rainfall on a quiet street", category: "nature", filePath: "/sounds/nature/rain.mp3" },
  { id: "thunder", name: "Thunder", description: "Distant rumbles with rain", category: "nature", filePath: "/sounds/nature/thunder.mp3" },
  { id: "wind", name: "Wind", description: "Gentle breeze through open fields", category: "nature", filePath: "/sounds/nature/wind.mp3" },
  { id: "ocean", name: "Ocean Waves", description: "Waves rolling onto a sandy shore", category: "nature", filePath: "/sounds/nature/ocean.mp3" },
  { id: "forest", name: "Forest", description: "Rustling leaves and woodland ambience", category: "nature", filePath: "/sounds/nature/forest.mp3" },
  { id: "birds", name: "Birds", description: "Morning birdsong and chirping", category: "nature", filePath: "/sounds/nature/birds.mp3" },
  { id: "creek", name: "Creek", description: "Water trickling over smooth stones", category: "nature", filePath: "/sounds/nature/creek.mp3" },

  { id: "cafe", name: "Cafe", description: "Murmuring chatter and clinking cups", category: "urban", filePath: "/sounds/urban/cafe.mp3" },
  { id: "city-traffic", name: "City Traffic", description: "Muffled cars and city hum", category: "urban", filePath: "/sounds/urban/city-traffic.mp3" },
  { id: "keyboard", name: "Keyboard", description: "Rhythmic mechanical key presses", category: "urban", filePath: "/sounds/urban/keyboard.mp3" },
  { id: "library", name: "Library", description: "Hushed whispers and page turns", category: "urban", filePath: "/sounds/urban/library.mp3" },

  { id: "fireplace", name: "Fireplace", description: "Wood crackling in a warm hearth", category: "ambient", filePath: "/sounds/ambient/fireplace.mp3" },
  { id: "fan", name: "Fan", description: "Steady whir of a desk fan", category: "ambient", filePath: "/sounds/ambient/fan.mp3" },
  { id: "ac-hum", name: "AC Hum", description: "Low drone of air conditioning", category: "ambient", filePath: "/sounds/ambient/ac-hum.mp3" },
  { id: "wind-chimes", name: "Wind Chimes", description: "Delicate metallic tones in the breeze", category: "ambient", filePath: "/sounds/ambient/wind-chimes.mp3" },

  { id: "lofi-beats", name: "Lo-fi Beats", description: "Chill downtempo hip-hop grooves", category: "music", filePath: "/sounds/music/lofi-beats.mp3" },
  { id: "soft-piano", name: "Soft Piano", description: "Gentle piano chords and melodies", category: "music", filePath: "/sounds/music/soft-piano.mp3" },
  { id: "ambient-pads", name: "Ambient Pads", description: "Warm, evolving synth textures", category: "music", filePath: "/sounds/music/ambient-pads.mp3" },

  { id: "white-noise", name: "White Noise", description: "Full-spectrum static hiss", category: "focus", filePath: "/sounds/focus/white-noise.mp3" },
  { id: "pink-noise", name: "Pink Noise", description: "Softer, deeper noise like a waterfall", category: "focus", filePath: "/sounds/focus/pink-noise.mp3" },
  { id: "brown-noise", name: "Brown Noise", description: "Deep, rumbling low-frequency wash", category: "focus", filePath: "/sounds/focus/brown-noise.mp3" },
];

export const CATEGORIES: { id: SoundCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "nature", label: "Nature" },
  { id: "urban", label: "Urban" },
  { id: "ambient", label: "Ambient" },
  { id: "music", label: "Music" },
  { id: "focus", label: "Focus" },
];
