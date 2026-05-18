import { DashboardShell } from "@/components/dashboard/shell";
import { MetricCard } from "@/components/dashboard/metric-card";
import { LiveMap } from "@/components/dashboard/live-map";
import { FareBreakdownPanel } from "@/components/dashboard/fare-breakdown";
import { Button } from "@/components/ui/button";
import { buildSnapshot } from "@/lib/simulation";
import { CarFront, MapPin, ShieldCheck } from "lucide-react";

export default function PassengerPage() {
  const s = buildSnapshot();
  return <DashboardShell title="Passenger App" subtitle="Book with visible base, distance, time, Ktod, K_balance, driver earnings, platform fee, and a strict +20% final cap.">
    <div className="grid gap-5 lg:grid-cols-[.85fr_1.4fr_.8fr]">
      <section className="space-y-5 rounded-3xl border border-line bg-panel/70 p-5 shadow-glow"><h2 className="text-2xl font-black">Create order</h2>{["Pickup · Times Square", "Dropoff · SoHo Cooperative Hub", "Tariff · Comfort"].map((v) => <div key={v} className="rounded-2xl border border-line bg-black/25 p-4"><MapPin className="mb-2 h-4 w-4 text-taxi" /><p className="text-sm font-bold">{v}</p></div>)}<Button className="w-full">Order transparent ride</Button><p className="text-xs leading-5 text-slate-400"><ShieldCheck className="mr-1 inline h-4 w-4 text-cyanx" />Current Kt locks at order creation. Actual route can never exceed estimate by more than 20%.</p></section>
      <LiveMap drivers={s.drivers.slice(0, 4)} demands={s.demands} route={[s.activeRide.pickup, s.activeRide.dropoff]} />
      <aside className="space-y-5"><MetricCard label="Driver ETA" value="3 min" hint="Nearest cooperative driver" /><div className="rounded-3xl border border-line bg-black/30 p-5"><CarFront className="text-taxi" /><h3 className="mt-3 text-xl font-black">Amina Carter</h3><p className="text-sm text-slate-400">Comfort · 4.72 rating · Pro driver subscription</p></div><FareBreakdownPanel fare={s.fare} /></aside>
    </div>
  </DashboardShell>;
}
