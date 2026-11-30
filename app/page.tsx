import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor } from "@/lib/auth";
import { MarketingFooter, MarketingNav } from "@/components/marketing";

export const metadata: Metadata = {
  title: "Clixly · Advertising measurement",
  description: "Clixly keeps the click an ad sent and the conversion you pay on the same record.",
};
export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role));
  return (
    <div className="bg-canvas text-ink">
      <MarketingNav />
      <main>
        <section className="border-b border-ink">
          <div className="mx-auto grid max-w-[1180px] lg:grid-cols-[1.3fr_0.7fr]">
            <div className="px-5 py-14 sm:px-8 lg:py-20">
              <p className="text-[12px] uppercase tracking-[0.18em] text-faint">An issue on measurement</p>
              <h1 className="mt-4 max-w-xl font-display text-[3.4rem] font-medium leading-[0.95] sm:text-[5rem]">The ad sent a click. The payout needs that same click.</h1>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">Clixly is the record between a media buy and an approved conversion. It does not invent spend. It counts the click, the match, and the margin.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/login" className="bg-ink px-4 py-2.5 text-[14px] text-white">Read the issue</Link>
                <Link href="/the-click" className="border border-ink px-4 py-2.5 text-[14px]">The click</Link>
              </div>
            </div>
            <aside className="border-t border-ink bg-ink px-6 py-10 text-night-text lg:border-l lg:border-t-0">
              <p className="text-[11px] uppercase tracking-[0.16em] text-brand-soft">Illustrative campaign · not live</p>
              <p className="mt-6 font-display text-[2.4rem] leading-none">Example search buy</p>
              <dl className="mt-6 space-y-3 font-mono text-[12.5px] text-night-muted">
                <div className="flex justify-between gap-4"><dt>Click</dt><dd className="text-night-text">recorded</dd></div>
                <div className="flex justify-between gap-4"><dt>Redirect</dt><dd className="text-night-text">HTTP 302</dd></div>
                <div className="flex justify-between gap-4"><dt>Conversion</dt><dd className="text-night-text">matched</dd></div>
                <div className="flex justify-between gap-4"><dt>Margin</dt><dd className="text-night-text">revenue − payout</dd></div>
              </dl>
            </aside>
          </div>
        </section>
        <section className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="font-display text-[4rem] leading-none text-faint">01</p>
          <div>
            <h2 className="font-display text-[2.6rem] font-medium leading-tight">When Google supplies the landing address, that is the address.</h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">force_transparent=true before redirection_url. The response is a 302. Clixly adds only click_id and campaign_id. No interstitial, no cookie, Cache-Control: no-store. /t/ and /s/ both. A private address or an uncertified nested tracker is HTTP 400. Clixly is not certified until Google says so.</p>
            <p className="mt-4"><Link href="/click-tracker" className="underline">Redirect specification</Link></p>
          </div>
        </section>
        <section className="border-y border-ink">
          <div className="mx-auto grid max-w-[1180px] md:grid-cols-3">
            {[
              ["02", "The buy", "A publisher gets a link after the offer is opened to them.", "/the-buy"],
              ["03", "The conversion", "The advertiser’s postback must name the click. A repeated order id is not paid twice.", "/the-conversion"],
              ["04", "The margin", "Approved conversions only. Profit is revenue minus payout.", "/the-margin"],
            ].map(([n, title, body, href]) => (
              <Link key={n} href={href} className="border-b border-ink px-6 py-8 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
                <p className="font-display text-[2rem] text-faint">{n}</p>
                <h2 className="mt-2 font-display text-[1.8rem]">{title}</h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{body}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-6 px-5 py-16 sm:px-8">
          <div>
            <h2 className="font-display text-[3rem] leading-none">Write for a desk.</h2>
            <p className="mt-3 max-w-md text-muted">marketing@clixly.agency. There is no public registration. The legal entity name is not confirmed yet.</p>
          </div>
          <Link href="/the-desk" className="border border-ink px-4 py-2">Who reads it</Link>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
