import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function ContactCTA({
  title = "Let's Start the Conversation",
  body = "Interested in exploring whether solar is a good fit for your property?",
  cta = "Contact Us",
}: {
  title?: string;
  body?: string;
  cta?: string;
}) {
  return (
    <Section className="bg-brand-green text-white">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-3xl font-semibold">{title}</h2>
          <p className="mt-3 max-w-2xl text-lg text-white/90">{body}</p>
        </div>
        <Button href="/contact" className="bg-white text-brand-blue hover:bg-brand-yellow hover:text-ink">
          {cta}
        </Button>
      </Container>
    </Section>
  );
}
