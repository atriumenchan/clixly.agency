import type { Metadata } from "next";
import { PublicPage } from "@/components/marketing";
export const metadata: Metadata = { title: "The conversion" };
export default function Page() {
  return (
    <PublicPage eyebrow="The conversion" title="An order counts when it names a click we already have." intro={<p>The advertiser calls a private postback. It is not a click URL.</p>}>
      <h2>The wire</h2>
      <p>GET or POST. click_id, txid, goal, payout, revenue, status. Aliases are accepted. The click id joins the order to the offer and the publisher. The call is logged. A publisher postback fires after a counted conversion.</p>
      <h2>Once</h2>
      <p>A transaction id is kept once per offer. The same id again is logged and is not paid again. An unknown click id is not turned into money.</p>
    </PublicPage>
  );
}
