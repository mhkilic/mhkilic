import Link from "next/link";
import GreetingToggle from "./components/GreetingToggle";
export default function HomePage() {
  const projects = [
    {
      title: "mhkRepertuarım",
      description:
        "A React Native (Expo) Android app backed by Supabase for managing Turkish folk music repertoires, setlists, and lyrics.",
      tags: ["Expo", "Supabase", "TypeScript"],
    },
    {
      title: "mhkNotaPrototip",
      description:
        "Audio-to-sheet-music prototype powered by a Python FastAPI backend that extracts musical notes and exports MusicXML and MIDI.",
      tags: ["Expo", "FastAPI", "Python"],
    },
    {
      title: "mhkSesStudioAi",
      description:
        "Stem separation app using Demucs and FFmpeg to isolate vocals, percussion, bass, and keys from audio tracks.",
      tags: ["React Native", "Demucs", "FFmpeg"],
    },
    {
      title: "mhkPlayerPro",
      description:
        "A custom audio playback application built with Expo for practice and rehearsal.",
      tags: ["Expo", "Audio", "Mobile"],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-16">
        {/* Hero Section */}
        
        <header className="mb-16">
                   
          
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Personal Portfolio
          </p>
          <GreetingToggle />
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Developer, Musician & Maker
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Building mobile apps, audio tools, and practical electronics—from
            Turkish folk music software to custom workshop projects in Istanbul.
          </p>
        </header>

        {/* Projects Grid */}
        <section>
          <h2 className="mb-6 text-2xl font-semibold">Featured Projects</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300"
              >
                <h3 className="text-lg font-bold text-slate-900">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}