import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "The buy" };
export default function Page() {
  return (
    <PublicPage eyebrow="The buy" title="A campaign starts as an offer a publisher is allowed to run." intro={<p>Click domain: clixly.agency.</p>}>
      <h2>The offer</h2>
      <p>Landing URL, payout, revenue, goals, daily cap, country, device, and schedule. Access is approved before a tracking link exists. A publisher can have a custom payout on that offer.</p>
      <h2>The link</h2>
      <p><code>https://clixly.agency/t/CODE</code> stores the click and answers with HTTP 302 to the saved landing page. A smart link, /s/CODE, can rotate offers. With Google’s redirection_url, neither path uses the saved URL. The <Link href="/click-tracker">specification</Link> lists every parameter.</p>
    </PublicPage>
  );
}
