import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "The margin" };
export default function Page() {
  return (
    <PublicPage eyebrow="The margin" title="Margin is what remains after the publisher is paid." intro={<p>Clixly does not import ad-platform spend. It does not pretend to.</p>}>
      <h2>The sum</h2>
      <p>Revenue and payout come from approved conversions. Profit is the difference. EPC is revenue per counted click. Fraud and blocked clicks stay out of the totals. Reports group by time, offer, publisher, advertiser, goal, country, device, operating system, or source, and a row opens down to the click. CSV files follow the filters on screen.</p>
      <h2>The statement</h2>
      <p>A payout batch takes approved conversions that are not already on a paid statement. A reversal is refused once that statement is paid.</p>
    </PublicPage>
  );
}
