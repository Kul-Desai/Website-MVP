import type { Metadata } from "next";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { Stats } from "@/components/sections/Stats";
import { Story } from "@/components/sections/Story";
import { TeamPreview } from "@/components/sections/TeamPreview";
import { TrustBar } from "@/components/sections/TrustBar";
import { WhyUs } from "@/components/sections/WhyUs";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Farmer-First Solar Development",
  description:
    "Good Idea Solar helps family farms create long-term income through responsible solar development while keeping land productive.",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Stats />
      <Story />
      <Problem />
      <Solution />
      <WhyUs />
      <FeaturedProjects />
      <TeamPreview />
      <ContactCTA />
    </>
  );
}
