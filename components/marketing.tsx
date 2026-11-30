import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";

const NAV = [
  { href: "/the-buy", label: "The buy" },
  { href: "/the-click", label: "The click" },
  { href: "/the-conversion", label: "The conversion" },
  { href: "/the-margin", label: "The margin" },
  { href: "/the-desk", label: "The desk" },
];

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-canvas">
      <div className="mx-auto flex h-16 max-w-[1180px] items-end justify-between gap-6 px-5 pb-3 sm:px-8">
        <Link href="/" className="font-display text-[34px] leading-none" aria-label="Clixly home">Clixly</Link>
        <nav aria-label="Primary" className="mb-1 hidden items-center gap-5 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-[13px] text-muted hover:text-ink">{item.label}</Link>
          ))}
        </nav>
        <Link href="/login" className="mb-1 hidden bg-ink px-3 py-1.5 text-[13px] text-white lg:inline">Read the issue</Link>
        <details className="relative mb-1 lg:hidden">
          <summary className="grid size-9 list-none place-items-center border border-ink [&::-webkit-details-marker]:hidden" aria-label="Menu"><Icon name="menu" size={16} /></summary>
          <div className="absolute right-0 top-full mt-2 w-52 border border-ink bg-surface p-2">
            {NAV.map((item) => <Link key={item.href} href={item.href} className="block px-2 py-1.5 text-[14px]">{item.label}</Link>)}
            <Link href="/login" className="mt-1 block bg-ink px-2 py-1.5 text-center text-[14px] text-white">Read the issue</Link>
          </div>
        </details>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-ink bg-canvas">
      <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-[32px] leading-none">Clixly</p>
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-muted">Advertising measurement. The click the ad sent, and the conversion you count, are one record.</p>
        </div>
        <FooterColumn title="Issue" links={NAV.map((item) => [item.label, item.href])} />
        <FooterColumn title="Desk" links={[["Sign in", "/login"], ["Documentation", "/docs"], ["Redirect specification", "/click-tracker"], ["Terms", "/terms"], ["Privacy", "/privacy"], ["marketing@clixly.agency", "mailto:marketing@clixly.agency"]]} />
      </div>
      <div className="border-t border-ink">
        <p className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-2 px-5 py-4 text-[12px] text-muted sm:px-8">
          <span>© {new Date().getFullYear()} Clixly. clixly.agency</span>
          <span>HTTPS 302. Not cached. No redirect cookie.</span>
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.16em]">{title}</p>
      <ul className="mt-3 space-y-1.5 text-[14px] text-muted">
        {links.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-ink">{label}</Link></li>)}
      </ul>
    </div>
  );
}

export function PublicPage({ title, eyebrow, intro, children }: { title: string; eyebrow?: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas">
      <MarketingNav />
      <div className="border-b border-ink">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          {eyebrow ? <p className="text-[12px] uppercase tracking-[0.16em] text-faint">{eyebrow}</p> : null}
          <h1 className="mt-3 font-display text-[2.8rem] font-medium leading-[1.02] sm:text-[3.4rem]">{title}</h1>
          {intro ? <div className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">{intro}</div> : null}
        </div>
      </div>
      <main className="mx-auto max-w-3xl px-5 py-12 text-[16.5px] leading-relaxed sm:px-8 [&_a]:underline [&_code]:font-mono [&_code]:text-[13px] [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-[2rem] [&_h2]:font-medium [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}
