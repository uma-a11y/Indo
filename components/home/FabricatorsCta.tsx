import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export function FabricatorsCta() {
  return (
    <section className="bg-brass-500">
      <Container className="flex flex-col items-start justify-between gap-6 py-16 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-950/70">
            For the Trade
          </p>
          <h2 className="mt-3 max-w-xl font-serif text-3xl text-charcoal-950 sm:text-4xl">
            Wholesale pricing and inventory access for qualified professionals.
          </h2>
          <p className="mt-3 max-w-lg text-sm text-charcoal-950/80">
            We supply fabricators, contractors, builders, architects and designers.
            We don&apos;t sell direct to homeowners Work with your fabricator, or
            open a trade account with us.
          </p>
        </div>
        <div className="flex flex-shrink-0 gap-4">
          <Button href="/for-fabricators" variant="outline-dark" className="border-charcoal-950/40 text-charcoal-950 hover:border-charcoal-950 hover:text-charcoal-950 hover:bg-charcoal-950/10">
            How It Works
          </Button>
          <Button href="/contact" variant="brass" className="bg-charcoal-950 text-stone-50 border-charcoal-950 hover:bg-charcoal-900">
            Request Account
          </Button>
        </div>
      </Container>
    </section>
  );
}
