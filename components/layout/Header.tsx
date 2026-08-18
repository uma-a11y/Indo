"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/materials", label: "Materials" },
  { href: "/applied-looks", label: "Applied Looks" },
  { href: "/visualizer", label: "Visualizer" },
  { href: "/for-fabricators", label: "For Fabricators" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-100/10 bg-charcoal-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="flex flex-col leading-none" onClick={() => setOpen(false)}>
          <span className="font-serif text-xl tracking-wide text-stone-50">
            Indo American Stone
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.3em] text-brass-400">
            IQ Quartz &amp; Natural Stone
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname?.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  active ? "text-brass-400" : "text-stone-200 hover:text-brass-300"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <a
            href="tel:+12019559181"
            className="inline-flex items-center gap-2 rounded-full border border-brass-500/60 px-4 py-2 text-sm font-medium text-brass-300 transition-colors hover:bg-brass-500 hover:text-charcoal-950"
          >
            +1 (201) 955-9181
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-100/20 text-stone-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span className={`h-px w-5 bg-current transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-5 bg-current transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {open ? (
        <nav className="border-t border-stone-100/10 bg-charcoal-950 px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium tracking-wide text-stone-200 hover:text-brass-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="tel:+12019559181" className="text-sm font-medium text-brass-400">
                +1 (201) 955-9181
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
