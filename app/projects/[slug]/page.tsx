import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/projects"
        className="text-sm font-medium text-teal-600 hover:text-teal-700"
      >
        ← Back to Projects
      </Link>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {project.status}
        </span>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          {project.title}
        </h1>

        <p className="mt-4 text-lg text-slate-600">{project.description}</p>
        <p className="mt-4 text-slate-700">{project.details}</p>

        <div className="mt-6 flex flex-wrap gap-2">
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
    </main>
  );
}