import { team } from "@/content/team";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function TeamPreview() {
  return (
    <Section className="bg-mist/60">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
              Meet the Team
            </h2>
            <p className="mt-4 text-lg leading-8">
              Good Idea Solar brings together expertise in agriculture, engineering, military leadership, finance, and renewable energy development.
            </p>
            <Button href="/about" variant="secondary" className="mt-6">
              Learn More About Our Team
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {team.slice(0, 4).map((member) => (
              <div key={member.name} className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-blue font-heading font-semibold text-white">
                  {member.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <h3 className="font-heading text-lg font-medium text-ink">{member.name}</h3>
                  <p className="text-base text-charcoal">{member.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
