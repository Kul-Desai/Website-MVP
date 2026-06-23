import { projects } from "@/lib/projects";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";

const featuredSlugs = [
  "libertytown-sheep-farm",
  "henderson-county-sheriffs-office",
  "sandy-spring-csa",
];

export function FeaturedProjects() {
  const featured = featuredSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is (typeof projects)[number] => Boolean(project));

  return (
    <Section>
      <Container>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-2xl text-lg">
              Current work across Maryland and Tennessee shows how solar can support farms, public partners, and communities.
            </p>
          </div>
          <Button href="/projects" variant="secondary">
            View All Projects
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
