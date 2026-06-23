"use client";

import type { Project } from "@/lib/projects";

export function ProjectsMap({ projects }: { projects: Project[] }) {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const mappedProjects = projects.filter((project) => project.coords.lat && project.coords.lng);

  if (!token || mappedProjects.length === 0) {
    return (
      <div className="rounded-lg border border-mist bg-mist/60 p-6">
        <h2 className="font-heading text-2xl font-semibold text-ink">Project Map</h2>
        <p className="mt-3 max-w-3xl leading-7">
          Good Idea Solar currently has projects in development across Maryland and Tennessee. Exact project coordinates are not published on the site.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug} className="rounded-md bg-white px-4 py-3">
              <span className="font-semibold text-brand-blue">{project.name}</span>
              <span className="block text-base">
                {project.city}, {project.state}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-mist bg-mist/60 p-6">
      <h2 className="font-heading text-2xl font-semibold text-ink">Project Map</h2>
      <p className="mt-3">Mapbox is configured. Project-level coordinates will render when approved coordinates are available.</p>
    </div>
  );
}
