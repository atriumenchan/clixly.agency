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
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">Clixly is the record between a media buy and an approved conversion. It does not invent spend. It counts the click, the match, and the margin. This issue walks the whole path. Sample names below are illustrations, not a campaign you can look up.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#the-click" className="bg-ink px-4 py-2.5 text-[14px] text-white">Begin with the click</a>
                <Link href="/login" className="border border-ink px-4 py-2.5 text-[14px]">Sign in</Link>
              </div>
            </div>
            <aside className="border-t border-ink bg-ink px-6 py-10 text-night-text lg:border-l lg:border-t-0">
              <p className="text-[11px] uppercase tracking-[0.16em] text-brand-soft">In this issue</p>
              <ol className="mt-6 space-y-3 text-[15px]">
                {[
                  ["01", "The click", "#the-click"],
                  ["02", "The buy", "#the-buy"],
                  ["03", "The conversion", "#the-conversion"],
                  ["04", "The margin", "#the-margin"],
                  ["05", "The bad traffic", "#the-bad-traffic"],
                  ["06", "The desks", "#the-desks"],
                  ["07", "The redirect", "#the-redirect"],
                ].map(([n, title, href]) => (
                  <li key={n}><a href={href} className="flex gap-4 hover:text-white"><span className="text-faint">{n}</span>{title}</a></li>
                ))}
              </ol>
            </aside>
          </div>
        </section>

        <figure className="border-b border-ink">
          <img src="/photos/typewriter.jpg" alt="A typewriter with a blank sheet rolled in, before the issue has any words." className="max-h-[560px] w-full object-cover object-[center_30%]" />
          <figcaption className="mx-auto max-w-[1180px] px-5 py-2 text-[12px] text-faint sm:px-8">Photograph, Unsplash License. The issue starts blank. The click is the first line.</figcaption>
          <svg viewBox="0 0 960 88" className="mx-auto h-auto w-full max-w-[1180px]" role="img" aria-label="The issue runs from the buy, to the click, to the conversion, to the margin.">
            <rect width="960" height="88" fill="#f7f4ee" />
            <text x="32" y="52" fill="#141414" fontFamily="Newsreader, Georgia, serif" fontSize="28">Buy</text>
            <text x="250" y="52" fill="#141414" fontFamily="Newsreader, Georgia, serif" fontSize="28">Click</text>
            <text x="500" y="52" fill="#141414" fontFamily="Newsreader, Georgia, serif" fontSize="28">Conversion</text>
            <text x="780" y="52" fill="#141414" fontFamily="Newsreader, Georgia, serif" fontSize="28">Margin</text>
            <path d="M120 44 H230 M340 44 H480 M690 44 H760" stroke="#141414" strokeWidth="1" />
          </svg>
        </figure>

        <section className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8" aria-label="Illustrative issue">
          <p className="text-[12px] uppercase tracking-[0.14em] text-faint">This issue · illustrative · not live traffic</p>
          <dl className="mt-4 grid border border-ink sm:grid-cols-3">
            {[
              ["Clicks", "1", "The first line of the issue."],
              ["Approved conversions", "1", "A postback that named the click."],
              ["Margin", "revenue − payout", "Rejected rows stay at zero."],
            ].map(([label, value, note]) => (
              <div key={label} className="border-b border-ink px-4 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                <dt className="text-[12px] text-faint">{label}</dt>
                <dd className="mt-2 font-display text-[1.8rem] leading-none">{value}</dd>
                <dd className="mt-2 text-[13px] text-muted">{note}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[13px] text-muted">The signed-in issue uses these three fields from the database. This row is the shape, not a customer count.</p>
        </section>

        <section id="the-click" className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.35fr_1fr]">
          <p className="font-display text-[4rem] leading-none text-faint">01</p>
          <div>
            <h2 className="font-display text-[2.6rem] font-medium leading-tight">A click is written, then the visitor is sent.</h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">The link is clixly.agency/t/CODE. A smart link is /s/CODE and splits one URL across offers by weight. Clixly checks that the offer is open, under its cap, inside its countries, devices, and hours. It stores a click id with the time, IP, user agent, device, operating system, referrer, and the parameters on the link, including sub1 to sub10 and source. Country, city, and ISP are filled when the lookup returns them.</p>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">The answer is HTTPS and HTTP 302. There is no Clixly page in between, no redirect cookie, and the response is not cached. HSTS is set. A link without Google’s parameters still goes to the landing URL saved on the offer.</p>
            <p className="mt-4"><Link href="/the-click" className="underline">The click, continued</Link></p>
          </div>
        </section>

        <section id="the-buy" className="border-y border-ink">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.35fr_1fr]">
            <p className="font-display text-[4rem] leading-none text-faint">02</p>
            <div>
              <h2 className="font-display text-[2.6rem] font-medium leading-tight">A publisher does not get a link until the offer is opened to them.</h2>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">Offers can require approval. Until you approve, that publisher has no tracking link. You can keep the offer payout or set a different payout for that publisher. A public offer skips the request. Caps, country, device, and schedule still apply on every click.</p>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">The advertiser on the offer owns the revenue and the private postback. The publisher owns the traffic and, if they set one, the postback that fires after a counted conversion.</p>
            </div>
          </div>
        </section>

        <section id="the-conversion" className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.35fr_1fr]">
          <p className="font-display text-[4rem] leading-none text-faint">03</p>
          <div>
            <h2 className="font-display text-[2.6rem] font-medium leading-tight">The conversion has to name the click.</h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">The advertiser calls their postback, GET or POST, with click_id and an order id. Clixly finds the click, attaches the conversion to that offer and affiliate, and applies the goal’s payout and revenue when a goal is named. The call is logged.</p>
            <div className="mt-6 overflow-x-auto border border-ink">
              <table className="w-full min-w-[640px] text-left text-[14px]">
                <thead>
                  <tr className="border-b border-ink text-[12px] uppercase tracking-[0.12em] text-faint">{["What arrived", "What the issue does"].map((h) => <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {[
                    ["A known click and a new order id", "A conversion is stored."],
                    ["The same order id on the same offer", "Logged. Not paid again."],
                    ["An unknown click id", "Logged. Not paid."],
                    ["Outside the attribution window", "Not matched."],
                    ["Status rejected", "Kept on the record at zero."],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-border">
                      {row.map((cell) => <td key={cell} className="px-4 py-3 align-top">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13px] text-muted">Illustrative rules, not a log of orders.</p>
          </div>
        </section>

        <section id="the-margin" className="border-y border-ink bg-ink text-night-text">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.35fr_1fr]">
            <p className="font-display text-[4rem] leading-none text-faint">04</p>
            <div>
              <img src="/photos/newspaper.jpg" alt="A stack of folded newspapers, the business section visible at the edge." className="mb-6 aspect-[16/9] w-full object-cover" />
              <p className="mb-4 text-[12px] text-night-muted">Photograph, Unsplash License. The margin is a column in the issue, not a number invented for the cover.</p>
              <h2 className="font-display text-[2.6rem] font-medium leading-tight">Margin is revenue minus payout, on approved rows only.</h2>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-night-muted">Reports are in IST. Group by hour, day, month, offer, affiliate, advertiser, goal, country, device, operating system, or source. Open a row to the clicks and conversions under it, then open one click. CSV follows the filters. Flagged and blocked clicks stay out of the totals. The public issue does not print a revenue figure.</p>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-night-muted">A payout is a batch of approved conversions that are not already on a paid statement. A reversal is refused once that statement is paid. Rejected conversions never enter the batch.</p>
            </div>
          </div>
        </section>

        <section id="the-bad-traffic" className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.35fr_1fr]">
          <p className="font-display text-[4rem] leading-none text-faint">05</p>
          <div>
            <h2 className="font-display text-[2.6rem] font-medium leading-tight">Some traffic is marked, and still shown.</h2>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {[
                ["Agents", "Known bot, spider, crawler, and headless user agents are caught on the click."],
                ["Bursts", "Too many clicks from one IP on one offer inside the window can be flagged or blocked."],
                ["Lists", "A blocked IP does not reach the advertiser. Datacenter addresses can be flagged and kept out of totals."],
                ["Reviewers", "Google’s own ad checkers are flagged, not rejected, so a review takes the same hop as a visitor."],
                ["Private targets", "A private or local landing address returns HTTP 400 and does not redirect."],
                ["Nested trackers", "An uncertified nested tracker past the allowed depth returns HTTP 400."],
              ].map(([title, body]) => (
                <div key={title}>
                  <h3 className="font-display text-[1.6rem]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-2xl text-[15px] text-muted">Flagged rows stay visible to the publisher and the advertiser. They do not enter the totals the margin is built from.</p>
          </div>
        </section>

        <section id="the-desks" className="border-y border-ink">
          <div className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
            <p className="font-display text-[4rem] leading-none text-faint">06</p>
            <h2 className="mt-2 font-display text-[2.6rem] font-medium">Three desks read the same issue.</h2>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-[15px]">
                <thead>
                  <tr className="border-b border-ink">{["", "The desk", "The publisher", "The advertiser"].map((h) => <th key={h || "c"} className="py-3 pr-4 text-left font-display text-[1.2rem] font-medium">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {[
                    ["Offers", "Create them", "Those opened to them", "Their own"],
                    ["Clicks", "Every one", "Their own", "Their offers"],
                    ["Conversions", "Every one", "Their own", "Pending on their offers"],
                    ["Postbacks", "Both logs", "Their URL", "A private URL"],
                    ["Reports", "Every group", "Their results", "Their results"],
                    ["Rules and pay", "Full control", "See what was flagged", "See what was flagged"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-b border-border">
                      {row.map((cell) => <td key={cell} className="py-3 pr-4 align-top">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="the-redirect" className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.35fr_1fr]">
          <p className="font-display text-[4rem] leading-none text-faint">07</p>
          <div>
            <h2 className="font-display text-[2.6rem] font-medium leading-tight">When Google supplies the landing address, that is the address.</h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">force_transparent=true before redirection_url. The response is a 302. Clixly adds only click_id and campaign_id. No interstitial, no cookie, Cache-Control: no-store. /t/ and /s/ both. Clixly is not certified until Google says so.</p>
            <pre className="mt-6 overflow-x-auto border border-ink p-4 font-mono text-[12.5px] leading-relaxed">{`GET /t/CODE?force_transparent=true&redirection_url={lpurl}
HTTP/1.1 302
Cache-Control: no-store
Location: {lpurl}&click_id=…&campaign_id=…`}</pre>
            <p className="mt-4"><Link href="/click-tracker" className="underline">Redirect specification</Link></p>
          </div>
        </section>

        <section className="border-t border-ink">
          <div className="mx-auto grid max-w-[1180px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.4fr_1fr]">
            <h2 className="font-display text-[2.4rem]">Notes</h2>
            <div className="divide-y divide-border border-y border-ink">
              {[
                ["Who receives an issue?", "There is no public registration. Write to marketing@clixly.agency. The legal entity name is not confirmed yet."],
                ["Where is the record kept?", "In Clixly’s own database. The privacy page lists what a click and a conversion store."],
                ["Can the same order be paid twice?", "No. The transaction id is kept once per offer."],
                ["Is this certified?", "No. That is Google’s decision. This issue only describes the measurement."],
              ].map(([q, a]) => (
                <details key={q} className="py-4">
                  <summary className="cursor-pointer list-none font-display text-[1.45rem] [&::-webkit-details-marker]:hidden">{q}</summary>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-ink bg-ink text-night-text">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-6 px-5 py-16 sm:px-8">
            <div>
              <h2 className="font-display text-[3rem] leading-none">Write for a desk.</h2>
              <p className="mt-3 max-w-md text-night-muted">marketing@clixly.agency. If you already have a desk, sign in. This issue is the public account of how a click becomes a margin.</p>
            </div>
            <Link href="/login" className="border border-white px-4 py-2 text-white">Sign in</Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
