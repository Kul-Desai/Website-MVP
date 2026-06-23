import Image from "next/image";
import type { Project } from "@/lib/projects";
import { getRemainingAgriculturalAcres } from "@/lib/projects";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function ProjectDetail({ project }: { project: Project }) {
  const remainingAcres = getRemainingAgriculturalAcres(project);

  return (
    <>
      <section className="bg-brand-blue text-white">
        <Container className="grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-heading text-base font-semibold uppercase text-brand-yellow">
              {project.status}
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-4 text-xl text-white/85">
              {project.city}, {project.state} · {project.demonstrates}
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white/10">
            <Image
              src={project.images[0]}
              alt={`${project.name} farm and solar project`}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>
      <Section>
        <Container>
          <div className="grid gap-5 md:grid-cols-4">
            {[
              ["Capacity", project.capacityLabel],
              ["Partner Farmland", `${project.partnerAcres} acres`],
              ["Solar Footprint", `${project.solarAcres} acres`],
              ["Agricultural Use", project.agUse],
            ].map(([label, value]) => (
              <Card key={label}>
                <dt className="text-base text-charcoal/70">{label}</dt>
                <dd className="mt-2 font-heading text-2xl font-semibold text-brand-blue">{value}</dd>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <Section className="bg-mist/60">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink">About the Project</h2>
            <p className="mt-5 max-w-3xl text-lg leading-8">{project.description}</p>
          </div>
          <Card>
            <h2 className="font-heading text-2xl font-semibold text-ink">Farm Impact</h2>
            <dl className="mt-5 space-y-3">
              <div className="flex justify-between gap-4 border-b border-mist pb-3">
                <dt>Remaining agricultural land</dt>
                <dd className="font-semibold">{remainingAcres} acres</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-mist pb-3">
                <dt>Agricultural use</dt>
                <dd className="text-right font-semibold">{project.agUse}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Farm status</dt>
                <dd className="font-semibold">Active agricultural property</dd>
              </div>
            </dl>
          </Card>
        </Container>
      </Section>
      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-semibold text-ink">Community Impact</h2>
              <p className="mt-5 text-lg leading-8">
                This project supports local renewable energy generation while keeping the farm and surrounding community at the center of the development process.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-3xl font-semibold text-ink">Development Timeline</h2>
              <ol className="mt-5 grid gap-3 text-lg">
                {["Site identified", "Feasibility review", "Development underway", "Long-term operations"].map(
                  (step) => (
                    <li key={step} className="rounded-lg border border-mist px-4 py-3">
                      {step}
                    </li>
                  ),
                )}
              </ol>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="bg-mist/60">
        <Container>
          <h2 className="font-heading text-3xl font-semibold text-ink">Photo Gallery</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {project.images.map((image) => (
              <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white">
                <Image
                  src={image}
                  alt={`${project.name} project gallery image`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-lg bg-brand-green p-6 text-white sm:flex sm:items-center sm:justify-between">
            <p className="max-w-2xl text-xl">
              Interested in exploring whether solar is a good fit for your property?
            </p>
            <Button href="/contact" className="mt-5 bg-white text-brand-blue hover:bg-brand-yellow hover:text-ink sm:mt-0">
              Discuss Your Property
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
