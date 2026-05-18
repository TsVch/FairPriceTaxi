"use client";

import { motion } from "framer-motion";
import type { DemandState, DriverState, GeoPoint } from "@/lib/types";

export function LiveMap({ drivers, demands, route }: { drivers: DriverState[]; demands: DemandState[]; route?: GeoPoint[] }) {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-line bg-radar shadow-cyan">
      <div className="absolute inset-0 bg-grid bg-[length:42px_42px] opacity-60" />
      <div className="absolute left-5 top-5 z-10 rounded-2xl border border-line bg-black/45 px-4 py-3 text-xs uppercase tracking-[.25em] text-cyanx">OpenStreetMap / H3 live layer</div>
      {Array.from({ length: 24 }).map((_, i) => (
        <div key={i} className="hexagon absolute border border-cyanx/15 bg-cyanx/[.025]" style={{ width: 96, height: 82, left: `${(i % 6) * 17 + 4}%`, top: `${Math.floor(i / 6) * 23 + 13}%` }} />
      ))}
      {route && <svg className="absolute inset-0 h-full w-full"><polyline points="20,320 150,250 285,285 420,190 570,230 710,115" fill="none" stroke="#ff9f1c" strokeWidth="4" strokeDasharray="10 8" /></svg>}
      {demands.map((d, i) => <motion.div key={d.id} animate={{ scale: [1, 1.8, 1], opacity: [.45, .1, .45] }} transition={{ repeat: Infinity, duration: 2.4, delay: i * .08 }} className="absolute h-10 w-10 rounded-full bg-taxi/35 blur-sm" style={{ left: `${((d.lng + 74.02) * 1600) % 92}%`, top: `${((40.79 - d.lat) * 1800) % 88}%` }} />)}
      {drivers.map((d, i) => <motion.div key={d.id} animate={{ x: [0, 8, -4, 0], y: [0, -5, 5, 0] }} transition={{ repeat: Infinity, duration: 5 + i }} className="absolute z-20 flex h-8 w-8 items-center justify-center rounded-full border border-cyanx bg-panel text-[10px] font-black text-cyanx shadow-cyan" style={{ left: `${((d.lng + 74.02) * 1600) % 92}%`, top: `${((40.79 - d.lat) * 1800) % 88}%` }}>TX</motion.div>)}
    </div>
  );
}
