import type { FareBreakdown } from "@/lib/types";
import { money } from "@/lib/utils";

export function FareBreakdownPanel({ fare }: { fare: FareBreakdown }) {
  const rows = [
    ["Base fare", money(fare.baseFare)], ["Distance cost", money(fare.distanceCost)], ["Time cost", money(fare.timeCost)], ["Ktod", fare.ktod.toFixed(2)], ["K_balance", fare.kBalance.toFixed(2)], ["Driver earnings", money(fare.driverEarnings)], ["Platform fee", money(fare.platformFee)]
  ];
  return <div className="rounded-3xl border border-line bg-black/30 p-5"> <h3 className="text-lg font-black">Transparent fare ledger</h3><div className="mt-4 space-y-3">{rows.map(([k,v]) => <div key={k} className="flex items-center justify-between border-b border-line pb-2 text-sm"><span className="text-slate-400">{k}</span><strong>{v}</strong></div>)}</div><div className="mt-5 rounded-2xl bg-taxi/15 p-4 text-center"><p className="text-xs uppercase tracking-[.25em] text-taxi">Final price{fare.capped ? " capped" : ""}</p><p className="text-4xl font-black text-taxi">{money(fare.finalPrice)}</p></div></div>;
}
