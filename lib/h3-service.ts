import { gridDisk, latLngToCell } from "h3-js";
import type { DriverState, DemandState } from "./types";

export const H3_RESOLUTION = 8;
export function cellFor(lat: number, lng: number) { return latLngToCell(lat, lng, H3_RESOLUTION); }
export function ringOne(cell: string) { return gridDisk(cell, 1); }

export function calculateKBalance(cell: string, drivers: DriverState[], demands: DemandState[]) {
  const cells = new Set(ringOne(cell));
  const supplyCount = drivers.filter((d) => d.online && d.free && cells.has(d.h3)).length;
  const demandCount = demands.filter((d) => d.h3 === cell && Date.now() - d.createdAt <= 5 * 60_000).length;
  if (demandCount === 0) return { kBalance: 1, supplyCount, demandCount, ratio: 0, neighborCells: Array.from(cells) };
  const safeSupply = supplyCount === 0 ? 0.1 : supplyCount;
  const ratio = demandCount / safeSupply;
  const kBalance = Math.min(1.5, 1.0 + Math.min(0.5, Math.max(0, (ratio - 1.0) * 0.6)));
  return { kBalance: Math.round(kBalance * 100) / 100, supplyCount, demandCount, ratio: Math.round(ratio * 100) / 100, neighborCells: Array.from(cells) };
}
