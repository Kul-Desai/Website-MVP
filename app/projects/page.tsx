import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectsMap } from "@/components/projects/ProjectsMap";
import { projects } from "@/lib/projects";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Projects",
  path: "/projects",
  description:
    "Explore Good Idea Solar projects in development across Maryland and Tennessee, including livestock, crop, and public-sector partnerships.",
});

export default function ProjectsPage() {
  return (
    <>
      <Section>
        <Container>
          <div className="max-w-3xl">
            <p className="font-heading text-base font-semibold uppercase text-brand-green">
              Projects
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Solar projects that keep farms and communities at the center.
            </h1>
            <p className="mt-5 text-xl leading-8">
              Our launch projects show how responsible solar development can support working land, public partners, and local energy generation.
            </p>
          </div>
          <div className="mt-10">
            <ProjectsMap projects={projects} />
          </div>
        </Container>
      </Section>
      <Section className="bg-mist/60">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </Section>
      <ContactCTA body="Interested in exploring whether solar is a good fit for your property?" cta="Discuss Your Property" />
    </>
  );
}
