import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="bg-white">
      <Container className="grid min-h-[calc(100vh-5rem)] items-center gap-10 py-10 lg:grid-cols-[1fr_0.9fr] lg:py-16">
        <div className="max-w-3xl">
          <p className="mb-4 font-heading text-base font-semibold uppercase text-brand-green">
            Built by Farmers for Farmers
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
            Solar for the Farm, Not the Farm for Solar
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-charcoal">
            Good Idea Solar partners with family farms to create long-term income through solar development while preserving productive farmland and strengthening local communities.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/projects">View Our Projects</Button>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-mist">
          <Image
            src="/images/JSG_Sheep1.jpeg"
            alt="Sheep grazing on farmland near solar panels"
            fill
            priority
            loading="eager"
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
