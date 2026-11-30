import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "The desk" };
export default function Page() {
  return (
    <PublicPage eyebrow="The desk" title="Three readers. One campaign record." intro={<p>Accounts are issued. There is no public sign-up.</p>}>
      <h2>The issue</h2>
      <p>Admins run offers, publishers, rules, and statements. The signed-in navigation is the issue, the campaigns, the buy, the result, and the standard.</p>
      <h2>Publisher and advertiser</h2>
      <p>Publishers see the offers opened to them, their conversions, flagged traffic, and their postback. Advertisers see their offers, pending conversions, flagged traffic, and their private postback URL.</p>
      <h2>Contact</h2>
      <p><a href="mailto:marketing@clixly.agency">marketing@clixly.agency</a>. The legal entity name is not confirmed yet. Rotate the development password before a public launch.</p>
    </PublicPage>
  );
}
