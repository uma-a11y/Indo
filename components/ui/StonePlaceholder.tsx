function hashSeed(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

/**
 * Abstract veined-stone placeholder used wherever a material or applied-look
 * image hasn't been uploaded in Sanity yet. Deterministic per `seed` so the
 * same material always renders the same placeholder instead of a random one.
 */
export function StonePlaceholder({
  seed = "stone",
  className = "",
}: {
  seed?: string;
  className?: string;
}) {
  const h = hashSeed(seed);
  const rotate = (h % 40) - 20;
  const rotate2 = ((h >> 3) % 40) - 20;
  const offset = (h % 60) + 10;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-charcoal-800 via-charcoal-900 to-charcoal-950 ${className}`}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-70"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d={`M ${-20} ${offset} C ${100} ${offset - 60}, ${180} ${offset + 80}, ${420} ${offset - 20}`}
          stroke="var(--color-brass-400)"
          strokeWidth="1.4"
          fill="none"
          opacity="0.55"
          transform={`rotate(${rotate} 200 150)`}
        />
        <path
          d={`M ${-20} ${offset + 90} C ${120} ${offset + 30}, ${220} ${offset + 160}, ${420} ${offset + 60}`}
          stroke="var(--color-stone-300)"
          strokeWidth="1"
          fill="none"
          opacity="0.35"
          transform={`rotate(${rotate2} 200 150)`}
        />
        <path
          d={`M ${-20} ${offset + 180} C ${140} ${offset + 140}, ${260} ${offset + 220}, ${420} ${offset + 150}`}
          stroke="var(--color-brass-300)"
          strokeWidth="0.75"
          fill="none"
          opacity="0.3"
          transform={`rotate(${rotate} 200 150)`}
        />
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(16,17,16,0.55)_100%)]" />
    </div>
  );
}
