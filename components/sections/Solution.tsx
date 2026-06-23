import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const benefits = [
  "Stable long-term income",
  "Keeps land in agriculture",
  "Local economic development",
  "Clean, locally generated energy",
  "Revenue share, not a flat lease",
];

export function Solution() {
  return (
    <Section>
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
            A Different Approach to Solar Development
          </h2>
          <p className="mt-5 text-lg leading-8">
            We work alongside farmers to convert a small portion of their land to solar — keeping most of the farm in agriculture and sharing the revenue the solar produces. It&apos;s a way for a farm to &quot;harvest the sun&quot;: a new, stable, long-term source of income, at no cost to the farmer, while delivering clean, locally generated energy to the surrounding community at below-market rates. Unlike many developers, we partner with farmers instead of buying or renting their land.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit) => (
            <li key={benefit} className="rounded-lg border border-mist bg-white p-4 font-heading font-medium text-brand-blue">
              {benefit}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
