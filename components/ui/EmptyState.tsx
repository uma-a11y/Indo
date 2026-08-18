import Link from "next/link";

export function EmptyState({
  title,
  description,
  tone = "light",
}: {
  title: string;
  description: string;
  tone?: "light" | "dark";
}) {
  const border = tone === "dark" ? "border-stone-100/15" : "border-charcoal-800/15";
  const titleColor = tone === "dark" ? "text-stone-100" : "text-charcoal-900";
  const descColor = tone === "dark" ? "text-stone-400" : "text-charcoal-600";

  return (
    <div className={`rounded-lg border border-dashed ${border} px-8 py-14 text-center`}>
      <p className={`font-serif text-xl ${titleColor}`}>{title}</p>
      <p className={`mx-auto mt-2 max-w-md text-sm ${descColor}`}>{description}</p>
      <Link
        href="/studio"
        className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brass-500 hover:text-brass-400"
      >
        Add content in Studio →
      </Link>
    </div>
  );
}
