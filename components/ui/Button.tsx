import Link from "next/link";

type Variant = "brass" | "outline-dark" | "outline-light" | "ghost-light";

const variants: Record<Variant, string> = {
  brass:
    "bg-brass-500 text-charcoal-950 hover:bg-brass-400 border border-brass-500",
  "outline-dark":
    "border border-charcoal-700 text-charcoal-900 hover:border-brass-500 hover:text-brass-600",
  "outline-light":
    "border border-stone-300/40 text-stone-100 hover:border-brass-400 hover:text-brass-300",
  "ghost-light": "text-stone-100 hover:text-brass-300",
};

export function Button({
  href,
  children,
  variant = "brass",
  className = "",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${variants[variant]} ${className}`;

  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
