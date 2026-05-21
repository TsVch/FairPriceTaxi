import { DashboardShell } from "@/components/dashboard/shell";
import { MetricCard } from "@/components/dashboard/metric-card";
import { LiveMap } from "@/components/dashboard/live-map";
import { FareBreakdownPanel } from "@/components/dashboard/fare-breakdown";
import { Button } from "@/components/ui/button";
import { buildSnapshot } from "@/lib/simulation";
import { money } from "@/lib/utils";
import { Clock, Navigation, Star } from "lucide-react";

export default function DriverPage() {
  const s = buildSnapshot();
  const driver = s.drivers[0];
  return <DashboardShell title="Driver Cockpit" subtitle="Online shift console with live GPS, H3 demand balance, subscription payout, and capped fare telemetry.">
    <div className="grid gap-5 lg:grid-cols-[1.5fr_.9fr]">
      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-4"><MetricCard label="Today earnings" value={money(driver.earningsToday)} hint="Realtime counter" /><MetricCard label="H3 cell" value={driver.h3.slice(-6)} hint="Resolution 8" accent="cyan" /><MetricCard label="K_balance" value={s.balance.kBalance.toFixed(2)} hint="Ring-1 supply" /><MetricCard label="Kt value" value={s.fare.ktod.toFixed(2)} hint="Time coefficient" /></div>
        <LiveMap drivers={s.drivers} demands={s.demands} route={[s.activeRide.pickup, s.activeRide.dropoff]} />
      </div>
      <aside className="space-y-5">
        <div className="rounded-3xl border border-line bg-panel/70 p-5 shadow-glow"><div className="flex items-center justify-between"><div><p className="text-xs uppercase tracking-[.3em] text-slate-400">Shift status</p><h2 className="mt-2 text-3xl font-black text-cyanx">ONLINE</h2></div><Button>Go offline</Button></div><div className="mt-5 grid grid-cols-3 gap-3 text-center"><div><Star className="mx-auto text-taxi" /><b>{driver.rating.toFixed(2)}</b><p className="text-xs text-slate-400">rating</p></div><div><Navigation className="mx-auto text-cyanx" /><b>{s.balance.supplyCount}</b><p className="text-xs text-slate-400">free nearby</p></div><div><Clock className="mx-auto text-taxi" /><b>{s.balance.demandCount}</b><p className="text-xs text-slate-400">requests</p></div></div></div>
        <FareBreakdownPanel fare={s.activeRide.fare} />
        <div className="rounded-3xl border border-line bg-black/30 p-5"><h3 className="font-black">Ride queue</h3>{["Elena Park · 3 min pickup", "Jon Bell · Comfort pending", "Airport demand spike"].map((r) => <div key={r} className="mt-3 rounded-2xl border border-line bg-white/5 p-3 text-sm text-slate-300">{r}</div>)}</div>
      </aside>
    </div>
  </DashboardShell>;
}
