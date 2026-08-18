import Link from "next/link";

import { Container } from "../ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-100/10 bg-charcoal-950 text-stone-300">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-serif text-xl text-stone-50">Indo American Stone</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
            Premium engineered quartz and natural stone, wholesale to fabricators,
            builders, architects and designers across the Northeast. Trade only
            building excellence since 2005.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            Explore
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/materials" className="hover:text-brass-300">Materials</Link></li>
            <li><Link href="/applied-looks" className="hover:text-brass-300">Applied Looks</Link></li>
            <li><Link href="/visualizer" className="hover:text-brass-300">Visualizer</Link></li>
            <li><Link href="/blog" className="hover:text-brass-300">Blog</Link></li>
            <li><Link href="/about" className="hover:text-brass-300">About Us</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            Trade &amp; Company
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/for-fabricators" className="hover:text-brass-300">For Fabricators</Link></li>
            <li><Link href="/contact" className="hover:text-brass-300">Request Trade Account</Link></li>
            <li><Link href="/careers" className="hover:text-brass-300">Careers</Link></li>
            <li><Link href="/studio" className="hover:text-brass-300">Admin / CMS</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-400">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-stone-400">
            <li>4-24 Sellers Street<br />Kearny, NJ 07032</li>
            <li>
              <a href="tel:+12019559181" className="hover:text-brass-300">
                Phone: +1 (201) 955-9181
              </a>
            </li>
            <li>Fax: +1 (201) 955-9185</li>
            <li>
              <a href="mailto:sales@indoamericanstone.com" className="hover:text-brass-300">
                sales@indoamericanstone.com
              </a>
            </li>
            <li className="pt-2 text-stone-500">
              Mon – Fri, 10am – 2pm (by appointment)
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-stone-100/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-stone-500 sm:flex-row">
          <p>© {year} Indo American Stone. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-brass-300">
              Privacy Policy
            </Link>
            <p>Wholesale to the trade only.</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
