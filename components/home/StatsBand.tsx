import { Container } from "../ui/Container";

const STATS = [
  { value: "2005", label: "Founded" },
  { value: "88,000", label: "Sq. Ft. Warehouse" },
  { value: "Kearny, NJ", label: "Northeast Distribution" },
  { value: "Trade Only", label: "Fabricators & Builders" },
];

export function StatsBand() {
  return (
    <section className="border-y border-charcoal-800/10 bg-stone-100">
      <Container className="grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center lg:text-left">
            <p className="font-serif text-3xl text-charcoal-950 sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.15em] text-charcoal-600">
              {stat.label}
            </p>
          </div>
        ))}
      </Container>
    </section>
  );
}
