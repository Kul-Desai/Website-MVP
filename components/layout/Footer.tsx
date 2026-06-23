import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-charcoal py-12 text-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Good Idea Solar home" className="relative mb-4 block h-16 w-52 bg-white">
              <Image
                src="/logo/final-01.png"
                alt="Good Idea Solar"
                fill
                sizes="208px"
                className="object-contain"
              />
            </Link>
            <p className="max-w-sm text-lg text-white/85">{site.tagline}</p>
          </div>
          <div>
            <h2 className="mb-4 font-heading text-lg font-semibold">Contact</h2>
            <address className="not-italic text-white/85">
              <p>
                <a className="hover:text-brand-yellow" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
              <p className="mt-2">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.postalCode}
              </p>
              <p className="mt-2">
                <a className="hover:text-brand-yellow" href={site.linkedin}>
                  LinkedIn
                </a>
              </p>
            </address>
          </div>
          <div>
            <h2 className="mb-4 font-heading text-lg font-semibold">Trust Signals</h2>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative h-16 w-16 overflow-hidden rounded bg-white p-1">
                <Image
                  src="/badges/Service-Disabled-Veteran-Owned-Certified.png"
                  alt="Service-Disabled Veteran-Owned Small Business certified"
                  fill
                  sizes="64px"
                  className="object-contain p-1"
                />
              </div>
              <div className="relative h-16 w-32 overflow-hidden rounded bg-white p-2">
                <Image
                  src="/badges/TenneSEIA.jpg"
                  alt="TenneSEIA member"
                  fill
                  sizes="128px"
                  className="object-contain p-2"
                />
              </div>
              <div className="flex h-16 w-32 items-center justify-center rounded border border-white/20 px-3 text-center text-sm text-white/80">
                Bethesda Green
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/15 pt-6 text-sm text-white/70">
          © {new Date().getFullYear()} Good Idea Solar.
        </div>
      </Container>
    </footer>
  );
}
