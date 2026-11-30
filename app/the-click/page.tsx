import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "The click" };
export default function Page() {
  return (
    <PublicPage eyebrow="The click" title="The click is written, then the visitor is already gone." intro={<p>There is no Clixly page in the hop.</p>}>
      <h2>On the row</h2>
      <p>Id, time, IP, user agent, device, referrer, geo when a lookup returns it, the parameters on the link, the offer, the publisher, and the landing URL.</p>
      <h2>On the response</h2>
      <p>HTTPS, HTTP 302, Cache-Control: no-store, no redirect cookie, HSTS. Google Ads mode appends only click_id and campaign_id to the address Google sent. Reviewers and visitors take the same hop.</p>
    </PublicPage>
  );
}
