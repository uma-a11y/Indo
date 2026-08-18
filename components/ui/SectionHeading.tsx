type Tone = "dark" | "light";

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: Tone;
  align?: "left" | "center";
  className?: string;
}) {
  const titleColor = tone === "dark" ? "text-charcoal-950" : "text-stone-50";
  const descColor = tone === "dark" ? "text-charcoal-700" : "text-stone-300";

  return (
    <div
      className={`${align === "center" ? "text-center mx-auto" : "text-left"} max-w-2xl ${className}`}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass-500">
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`font-serif text-3xl sm:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-base leading-relaxed ${descColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
