import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-mist bg-white/95 backdrop-blur">
      <Container className="relative flex min-h-20 items-center justify-between gap-6 py-3">
        <Link href="/" aria-label="Good Idea Solar home" className="relative block h-14 w-44 shrink-0">
          <Image
            src="/logo/final-01.png"
            alt="Good Idea Solar"
            fill
            priority
            sizes="176px"
            className="object-contain object-left"
          />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-heading text-base font-medium text-charcoal transition-colors hover:text-brand-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-green"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button href="/contact">Contact Us</Button>
        </div>
        <MobileNav />
      </Container>
    </header>
  );
}
