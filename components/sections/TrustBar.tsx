import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function TrustBar() {
  return (
    <section className="bg-brand-blue py-6 text-white">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-heading text-2xl font-semibold">Built by Farmers for Farmers</h2>
          <ul className="grid gap-3 text-base sm:grid-cols-2 lg:grid-cols-4">
            {site.trustSignals.map((signal) => (
              <li key={signal} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-brand-yellow">
                  ✓
                </span>
                <span>{signal}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
