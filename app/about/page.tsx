import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { faqs } from "@/content/faqs";
import { team } from "@/content/team";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About Us",
  path: "/about",
  description:
    "Learn how Good Idea Solar began with a family farm and grew into a farmer-first solar development company.",
});

const timeline = [
  ["2013", "Justin inherits the family farm in rural Maryland."],
  ["2020", "After years of running it at a loss, the family decides to convert a portion to solar."],
  ["2021", "Neighbors hear about it and ask Good Idea Solar to do the same for them."],
  ["2022", "Good Idea Solar is founded."],
  ["2023", "First projects underway; a 20-year power agreement signed for the Tennessee project."],
  ["Today", "4 projects in development across Tennessee and Maryland."],
];

const values = [
  ["Service", "We exist to help farmers, landowners, and communities succeed."],
  ["Trust", "We build lasting relationships through honesty, transparency, and follow-through."],
  ["Partnership", "We believe the best outcomes happen when everyone succeeds."],
];

const steps = [
  "Initial Conversation",
  "Site Evaluation",
  "Feasibility Assessment",
  "Development",
  "Construction",
  "Long-Term Operations",
];

export default function AboutPage() {
  return (
    <>
      <Section>
        <Container>
          <div className="max-w-3xl">
            <p className="font-heading text-base font-semibold uppercase text-brand-green">
              About Good Idea Solar
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Solar should be another crop to support the farm.
            </h1>
            <div className="mt-6 space-y-5 text-lg leading-8">
              <p>Good Idea Solar was founded on a simple idea: solar should be another crop to support the farm.</p>
            </div>
          </div>
        </Container>
      </Section>
      <Section className="bg-mist/60">
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl font-semibold text-ink">Our Story</h2>
            <div className="mt-6 space-y-5 text-lg leading-8">
              <p>Our story began when founder Justin Aydelotte inherited his family&apos;s farm and faced a challenge familiar to many landowners: the farm was still actively farming but was operating at a loss. We realized we had to do something different in order to keep the family farm profitable.</p>
              <p>As we explored our options, we discovered that using a small portion of the farm for solar could create stable, long-term income while preserving the rest of the land for agriculture. What started as a solution for one family farm became a mission to help others.</p>
              <p>Today, Good Idea Solar partners with farmers and landowners to develop solar projects that create new sources of revenue while supporting local communities and expanding access to clean, locally generated energy. We believe successful projects are built on trust, transparency, and long-term partnerships.</p>
              <p>Our team brings together expertise in agriculture, engineering, community engagement, finance, and renewable energy development. While our backgrounds are diverse, we share a common goal: helping farms remain productive, profitable, and positioned for the future.</p>
            </div>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <h2 className="font-heading text-3xl font-semibold text-ink">Our Story Timeline</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {timeline.map(([year, body]) => (
              <Card key={year}>
                <p className="font-heading text-2xl font-semibold text-brand-blue">{year}</p>
                <p className="mt-3 leading-7">{body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <h2 className="font-heading text-3xl font-semibold text-ink">Our Values</h2>
              <p className="mt-4 text-lg leading-8">
                Service, trust, and partnership guide every conversation and every project.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {values.map(([title, body]) => (
                <Card key={title}>
                  <h3 className="font-heading text-2xl font-medium text-brand-blue">{title}</h3>
                  <p className="mt-3 leading-7">{body}</p>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </Section>
      <Section className="bg-brand-blue text-white">
        <Container>
          <h2 className="font-heading text-3xl font-semibold">How It Works</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {steps.map((step, index) => (
              <div key={step} className="rounded-lg border border-white/20 bg-white/10 p-4">
                <p className="font-heading text-2xl font-semibold text-brand-yellow">{index + 1}</p>
                <h3 className="mt-3 font-heading text-lg font-medium">{step}</h3>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink">Why We&apos;re Different</h2>
            <p className="mt-5 text-lg leading-8">
              We&apos;re local, farmer-first, and we share revenue rather than offering a flat lease. We source land and develop projects in-house, giving landowners clarity and a partner who understands both the agricultural and development sides of the work.
            </p>
          </div>
          <Card>
            <h3 className="font-heading text-2xl font-medium text-brand-blue">If we do our jobs correctly:</h3>
            <ul className="mt-5 space-y-3 text-lg">
              <li>The farm wins.</li>
              <li>The community wins.</li>
              <li>Good Idea Solar succeeds as a result.</li>
            </ul>
          </Card>
        </Container>
      </Section>
      <Section className="bg-mist/60">
        <Container>
          <h2 className="font-heading text-3xl font-semibold text-ink">Meet the Team</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8">
            Good Idea Solar brings together expertise in agriculture, engineering, military leadership, finance, and renewable energy development. Our team is united by a commitment to helping farms remain productive, profitable, and connected to their communities.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {team.map((member) => (
              <Card key={member.name} className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-blue font-heading text-2xl font-semibold text-white">
                  {member.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <h3 className="mt-4 font-heading text-xl font-medium text-ink">{member.name}</h3>
                <p className="mt-2 text-base">{member.title}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink">FAQ</h2>
            <p className="mt-4 text-lg leading-8">
              A few common questions farmers and landowners ask during an early conversation.
            </p>
            <Button href="/contact" className="mt-6">
              Talk With Our Team
            </Button>
          </div>
          <Accordion items={faqs} />
        </Container>
      </Section>
      <ContactCTA title="Talk With Our Team" body="We'd be happy to discuss whether solar is a good fit for your farm." cta="Contact Us" />
    </>
  );
}
