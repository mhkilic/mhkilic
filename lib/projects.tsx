export const projects = [
  {
    slug: "mhk-repertuarim",
    title: "mhkRepertuarım",
    status: "v1.2 Preview APK",
    description:
      "A React Native (Expo) Android app backed by Supabase for managing Turkish folk music repertoires, setlists, and lyrics.",
    details:
      "Includes multi-criteria metadata filtering, favorites, custom setlists, and a swipeable stage/rehearsal lyrics and sheet-music viewer.",
    tags: ["Expo", "Supabase", "TypeScript"],
  },
  {
    slug: "mhk-nota-prototip",
    title: "mhkNotaPrototip",
    status: "Active Prototype",
    description:
      "Audio-to-sheet-music prototype powered by a Python FastAPI backend that extracts musical notes and exports MusicXML and MIDI.",
    details:
      "Built as a standalone prototype to transcribe recordings into notes before integrating into the main music apps.",
    tags: ["Expo", "FastAPI", "Python"],
  },
  {
    slug: "mhk-ses-studio-ai",
    title: "mhkSesStudioAi",
    status: "In Development",
    description:
      "Stem separation app using Demucs and FFmpeg to isolate vocals, percussion, bass, and keys from audio tracks.",
    details:
      "Designed to help musicians practice by isolating or muting individual instruments in a song.",
    tags: ["React Native", "Demucs", "FFmpeg"],
  },
  {
    slug: "mhk-player-pro",
    title: "mhkPlayerPro",
    status: "Preview APK",
    description:
      "A custom audio playback application built with Expo for practice and rehearsal.",
    details:
      "Tailored for rehearsal workflows with quick track loading and Android preview builds.",
    tags: ["Expo", "Audio", "Mobile"],
  },
];