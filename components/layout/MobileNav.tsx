"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-mist bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="sr-only">Menu</span>
        <span className="relative block h-7 w-7">
          <Image src="/logo/Meatball.jpg" alt="" fill sizes="28px" className="object-contain" aria-hidden="true" />
        </span>
      </button>
      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className="absolute left-0 right-0 top-full border-b border-mist bg-white px-5 py-5 shadow-lg"
      >
        <nav aria-label="Mobile primary">
          <div className="flex flex-col gap-4">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-heading text-lg font-medium text-brand-blue"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-2 w-full">
              Contact Us
            </Button>
          </div>
        </nav>
      </div>
    </div>
  );
}
