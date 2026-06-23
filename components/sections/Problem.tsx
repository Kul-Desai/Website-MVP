import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function Problem() {
  return (
    <Section className="bg-mist/60">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
              Family Farms Need New Revenue Streams
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8">
              Being a small farmer is harder than ever. Between volatile crop and commodity prices, unpredictable weather, and rising costs, the average small family farm operates at a loss — even though small family farms own most of the country&apos;s farmland. Families want an alternative that lets them keep farming and keep their land.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Card>
              <p className="font-heading text-2xl font-semibold text-brand-blue">~$4</p>
              <p className="mt-2">lost per acre, per year, from farming</p>
            </Card>
            <Card>
              <p className="font-heading text-2xl font-semibold text-brand-blue">~89%</p>
              <p className="mt-2">of U.S. farmland is owned by small family farms</p>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}
