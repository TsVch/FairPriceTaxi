import Link from "next/link";
import { ArrowRight, RadioTower, ShieldCheck, TaxiFront } from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";

const portals = [
  { href: "/driver", title: "Driver Cockpit", copy: "Live income, H3 cell balance, ride queue, transparent payout.", icon: TaxiFront },
  { href: "/passenger", title: "Passenger App", copy: "Book a ride with locked Kt, visible fees, capped final fare.", icon: ShieldCheck },
  { href: "/admin", title: "Dispatch Center", copy: "Watch supply, demand, K_balance cron, Redis mock telemetry.", icon: RadioTower }
];

export default function Home() {
  return (
    <main className="min-h-screen px-5 py-8 md:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-line bg-panel/70 p-8 shadow-glow backdrop-blur-xl md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[.45em] text-taxi">Cooperative mobility OS</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-tight md:text-7xl">TAXIMETER PRO</h1>
          <p className="mt-5 max-w-3xl text-lg text-slate-300">A production-grade MVP for fair taxi pricing: H3 geologic balancing, no hidden surge, live transparent fare accounting, and driver-first subscriptions.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <MetricCard label="Max K_balance" value="1.50" hint="Hard cap, never x2-x5" />
            <MetricCard label="Fare cap" value="+20%" hint="Final safeguard over estimate" />
            <MetricCard label="H3 resolution" value="8" hint="Cell + ring-1 supply" />
          </div>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {portals.map(({ href, title, copy, icon: Icon }) => (
            <Link key={href} href={href} className="group rounded-3xl border border-line bg-white/[.04] p-6 transition hover:border-taxi/70 hover:bg-taxi/10 hover:shadow-glow">
              <Icon className="h-9 w-9 text-taxi" />
              <h2 className="mt-5 text-2xl font-bold">{title}</h2>
              <p className="mt-2 min-h-16 text-sm leading-6 text-slate-300">{copy}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyanx">Open interface <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
