import Link from "next/link";

const CATEGORIES: { value: string; label: string }[] = [
  { value: "quartz", label: "IQ Quartz" },
  { value: "granite", label: "Granite" },
  { value: "marble", label: "Marble" },
  { value: "quartzite", label: "Quartzite" },
  { value: "all", label: "All Materials" },
];

export function CategoryTabs({ active, query }: { active: string; query?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => {
        const isActive = active === cat.value;
        const params = new URLSearchParams();
        if (cat.value !== "quartz") params.set("category", cat.value);
        if (query) params.set("q", query);
        const qs = params.toString();

        return (
          <Link
            key={cat.value}
            href={qs ? `/materials?${qs}` : "/materials"}
            className={`rounded-full border px-5 py-2 text-sm font-medium tracking-wide transition-colors ${
              isActive
                ? "border-brass-500 bg-brass-500 text-charcoal-950"
                : "border-charcoal-800/15 text-charcoal-700 hover:border-brass-400 hover:text-brass-600"
            }`}
          >
            {cat.label}
          </Link>
        );
      })}
    </div>
  );
}
