import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  path: "/contact",
  description:
    "Contact Good Idea Solar to discuss your farm, property, community partnership, or current solar development projects.",
});

export default function ContactPage() {
  return (
    <Section>
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-heading text-base font-semibold uppercase text-brand-green">
            Contact
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Let&apos;s Start the Conversation
          </h1>
          <p className="mt-5 text-xl leading-8">
            Whether you&apos;re a farmer interested in exploring solar, a community partner, or simply want to learn more about our projects, we&apos;d love to hear from you.
          </p>
          <div className="mt-8 rounded-lg bg-mist/60 p-5">
            <h2 className="font-heading text-2xl font-semibold text-ink">Contact Information</h2>
            <p className="mt-4">
              <a className="font-semibold text-brand-blue hover:text-brand-green" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
            <p className="mt-3">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.state} {site.address.postalCode}
            </p>
            <p className="mt-3">
              <a className="font-semibold text-brand-blue hover:text-brand-green" href={site.linkedin}>
                LinkedIn
              </a>
            </p>
          </div>
        </div>
        <ContactForm />
      </Container>
    </Section>
  );
}
