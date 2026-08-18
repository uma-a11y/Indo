import Image from "next/image";

import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal-950">
      <Image
        src="/images/hero-kitchen.jpg"
        alt="Waterfall stone island with a marble backsplash in a dark wood kitchen"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/95 via-charcoal-950/55 to-charcoal-950/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-charcoal-950/10" />
      <Container className="relative py-28 lg:py-40">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-400">
          PREMIUM ENGINEERED QUARTZ • EST. 2005 • TRUSTED ACROSS THE NORTHEAST
        </p>
        <h1 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.1] text-stone-50 sm:text-6xl">
          Setting the Standard in Premium Engineered Quartz.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-stone-300">
          For over two decades, Indo American Stone has delivered world-class engineered quartz surfaces trusted by architects, designers, builders, and industry professionals across the Northeast.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/materials" variant="brass">
            Browse Materials
          </Button>
          <Button href="/contact" variant="outline-light">
            Request Trade Account
          </Button>
        </div>
      </Container>
    </section>
  );
}
