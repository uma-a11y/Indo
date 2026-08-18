import type { AppliedLook } from "../../sanity/lib/types";
import { SanityImage } from "../ui/SanityImage";

export function AppliedLookCard({
  look,
  onClick,
}: {
  look: AppliedLook;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative block aspect-[4/5] w-full overflow-hidden rounded-lg text-left"
    >
      <SanityImage
        image={look.image}
        alt={look.title}
        seed={look._id}
        className="transition-transform duration-500 group-hover:scale-105"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass-300">
          {look.applicationType}
        </p>
        <p className="mt-1 font-serif text-lg text-stone-50">{look.title}</p>
      </div>
    </button>
  );
}
