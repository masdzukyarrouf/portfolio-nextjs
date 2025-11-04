import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; 

  const project = projects.find((p) => p.slug === slug);

  if (!project) return notFound();

  return (
    <section className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-4xl font-bold">{project.title}</h1>
      <img
        src={project.image}
        alt={project.title}
        className="rounded-lg shadow-md"
      />
      <p className="text-gray-600 leading-relaxed">{project.description}</p>

      {project.tech && (
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm dark:bg-gray-800 dark:text-gray-300"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-4">
        <a href={project.repo} target="_blank" rel="noopener noreferrer">
          <Button>View Code</Button>
        </a>

        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">Live Demo</Button>
          </a>
        )}
      </div>
    </section>
  );
}
