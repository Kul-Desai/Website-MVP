import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const reasons = [
  {
    title: "Farmer First",
    body: "We build projects that support farms and landowners, and we share the revenue rather than offering a flat lease.",
  },
  {
    title: "Long-Term Thinking",
    body: "We focus on lasting partnerships and sustainable outcomes.",
  },
  {
    title: "Community Focused",
    body: "We believe local communities should benefit from local energy.",
  },
  {
    title: "Proven Development",
    body: "We source land and develop projects in-house, combining agricultural understanding with solar development expertise.",
  },
];

export function WhyUs() {
  return (
    <Section className="bg-brand-blue text-white">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Why Good Idea Solar</h2>
          <p className="mt-4 text-lg text-white/85">
            Our work starts with the farm, then the income, then the community, then the energy.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <Card key={reason.title} className="border-white/20 bg-white text-charcoal">
              <h3 className="font-heading text-xl font-medium text-brand-blue">{reason.title}</h3>
              <p className="mt-3 leading-7">{reason.body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
