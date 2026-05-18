import { DashboardShell } from "@/components/dashboard/shell";
import { MetricCard } from "@/components/dashboard/metric-card";
import { LiveMap } from "@/components/dashboard/live-map";
import { buildSnapshot } from "@/lib/simulation";
import { redisMock } from "@/lib/redis-mock";
import { Activity, Database, RadioTower } from "lucide-react";

export default function AdminPage() {
  const s = buildSnapshot();
  const redis = redisMock.inspect();
  const cells = s.balance.neighborCells.slice(0, 7);
  return <DashboardShell title="Admin Dispatch Center" subtitle="Professional operations console for live driver locations, H3 heat, cron status, K_balance, and Redis mock telemetry.">
    <div className="grid gap-5 xl:grid-cols-[1.25fr_.75fr]">
      <section className="space-y-5"><div className="grid gap-4 md:grid-cols-4"><MetricCard label="Active drivers" value={String(s.drivers.filter(d => d.online).length)} hint="Driver pings /10s" /><MetricCard label="Open demand" value={String(s.demands.length)} hint="5 min rolling zset" /><MetricCard label="K_balance" value={s.balance.kBalance.toFixed(2)} hint={`ratio ${s.balance.ratio}`} /><MetricCard label="Cron TTL" value="35s" hint="Recalc every 30s" accent="cyan" /></div><LiveMap drivers={s.drivers} demands={s.demands} route={[s.activeRide.pickup, s.activeRide.dropoff]} /></section>
      <aside className="space-y-5"><div className="rounded-3xl border border-line bg-panel/70 p-5 shadow-glow"><h2 className="flex items-center gap-2 text-xl font-black"><RadioTower className="text-taxi" /> H3 grid visualization</h2><div className="mt-4 grid grid-cols-2 gap-3">{cells.map((cell) => <div key={cell} className="hexagon flex h-24 items-center justify-center border border-cyanx/35 bg-cyanx/10 p-3 text-center text-[10px] font-bold text-cyanx">{cell.slice(-8)}</div>)}</div></div><div className="rounded-3xl border border-line bg-black/30 p-5"><h2 className="flex items-center gap-2 text-xl font-black"><Activity className="text-taxi" /> System logs</h2>{["K_balance cron executed", "Demand zset pruned", "Driver pings refreshed", "Ride fare cap checked"].map((l, i) => <p key={l} className="mt-3 rounded-xl bg-white/5 p-3 text-xs text-slate-300">{new Date(Date.now() - i * 9000).toISOString()} · {l}</p>)}</div><div className="rounded-3xl border border-line bg-black/30 p-5"><h2 className="flex items-center gap-2 text-xl font-black"><Database className="text-cyanx" /> Redis mock inspector</h2><pre className="mt-4 overflow-auto rounded-2xl bg-black/50 p-4 text-xs text-cyanx">{JSON.stringify({ ...redis, cron: s.cron }, null, 2)}</pre></div></aside>
    </div>
  </DashboardShell>;
}
