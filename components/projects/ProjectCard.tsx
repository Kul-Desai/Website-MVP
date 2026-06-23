import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-lg border border-mist bg-white shadow-sm">
      <Link href={`/projects/${project.slug}`} className="group block">
        <div className="relative aspect-[4/3] bg-mist">
          <Image
            src={project.images[0]}
            alt={`${project.name} project imagery`}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-5">
          <p className="font-heading text-sm font-semibold uppercase text-brand-green">
            {project.city}, {project.state}
          </p>
          <h3 className="mt-2 font-heading text-2xl font-medium text-ink group-hover:text-brand-blue">
            {project.name}
          </h3>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-base">
            <div>
              <dt className="text-charcoal/70">Capacity</dt>
              <dd className="font-semibold text-charcoal">{project.capacityLabel}</dd>
            </div>
            <div>
              <dt className="text-charcoal/70">Status</dt>
              <dd className="font-semibold text-charcoal">{project.status}</dd>
            </div>
          </dl>
        </div>
      </Link>
    </article>
  );
}
