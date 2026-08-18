import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { StonePlaceholder } from "../ui/StonePlaceholder";

export function AboutTeaser() {
  return (
    <section className="bg-charcoal-950 py-24">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <StonePlaceholder seed="warehouse" className="absolute inset-0 h-full w-full" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            Our Story
          </p>
          <h2 className="mt-3 font-serif text-3xl text-stone-50 sm:text-4xl">
            Building excellence since 2005.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-stone-300">
            Founded in 2005, Indo American Stone has grown from a single row of
            locally sourced granite into one of the Northeast&apos;s leading stone
            distributors. Today, our signature quartz brand, IQ Quartz, reflects
            our commitment to innovation, consistency, and lasting quality
            backed by our philosophy: &ldquo;Work is Play.&rdquo;
          </p>
          <div className="mt-8">
            <Button href="/about" variant="outline-light">
              Learn Our Story
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
