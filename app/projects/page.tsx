import Link from "next/link";
import { projects } from "@/lib/projects";
export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight">All Projects</h1>
        <p className="mt-3 text-lg text-slate-600">
          Click any project to open its dynamic detail page.
        </p>
      </header>

      <div className="space-y-6">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/projects/${project.slug}`}
                className="text-xl font-bold text-slate-900 hover:text-teal-600"
              >
                {project.title} →
              </Link>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                {project.status}
              </span>
            </div>
            <p className="mt-3 text-slate-600">{project.description}</p>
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
          </article>
        ))}
      </div>
    </main>
  );
}