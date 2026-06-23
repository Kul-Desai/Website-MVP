import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function Stats() {
  return (
    <Section className="bg-mist/60">
      <Container>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {site.metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg bg-white p-6 shadow-sm">
              <p className="font-heading text-3xl font-bold text-brand-blue">{metric.value}</p>
              <p className="mt-2 text-charcoal">{metric.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
