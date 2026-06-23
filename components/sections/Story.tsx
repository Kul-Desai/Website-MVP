import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function Story() {
  return (
    <Section>
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-mist">
          <Image
            src="/images/JSG_Crops2.jpeg"
            alt="Crops growing around a solar installation"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
            Built by Farmers for Farmers
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8">
            Good Idea Solar began with a family farm. After watching a working farm struggle to stay profitable, we discovered that using a small portion of the land for solar could create stable, long-term income while preserving the rest for agriculture. What started as a solution for one family farm became a mission to help others.
          </p>
          <Button href="/about" variant="secondary" className="mt-7">
            Learn Our Story
          </Button>
        </div>
      </Container>
    </Section>
  );
}
