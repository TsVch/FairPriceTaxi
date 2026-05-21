import type { DemandState, DriverState, RideState, Tariff } from "./types";
import { calculateKBalance, cellFor } from "./h3-service";
import { estimateFare, round } from "./pricing";

const center = { lat: 40.758, lng: -73.9855 };
const names = ["Amina Carter", "Diego Rossi", "Maya Chen", "Niko Volkov", "Sam Rivera", "Lina Brooks", "Omar Haddad"];

function seededDrivers(): DriverState[] {
  return names.map((name, i) => {
    const lat = center.lat + Math.sin(i * 1.7) * 0.018;
    const lng = center.lng + Math.cos(i * 1.2) * 0.022;
    return { id: `drv_${i + 1}`, name, lat, lng, online: i !== 6, free: i !== 2, rating: 4.72 + i / 100, plan: i % 2 ? "Free" : "Pro", earningsToday: 6100 + i * 840, h3: cellFor(lat, lng) };
  });
}

export function buildSnapshot(tick = Math.floor(Date.now() / 1000)) {
  const drivers = seededDrivers().map((d, i) => {
    const lat = d.lat + Math.sin(tick / 16 + i) * 0.0028;
    const lng = d.lng + Math.cos(tick / 18 + i) * 0.0028;
    return { ...d, lat, lng, h3: cellFor(lat, lng), earningsToday: round(d.earningsToday + (tick % 900) * (i + 1) * 0.9) };
  });
  const tariffs: Tariff[] = ["Economy", "Comfort", "Business"];
  const demands: DemandState[] = Array.from({ length: 12 + (tick % 5) }, (_, i) => {
    const lat = center.lat + Math.sin(tick / 20 + i * 2.1) * 0.02;
    const lng = center.lng + Math.cos(tick / 21 + i * 1.4) * 0.023;
    return { id: `req_${i}`, lat, lng, h3: cellFor(lat, lng), createdAt: Date.now() - i * 17_000, tariff: tariffs[i % tariffs.length] };
  });
  const focusCell = drivers[0].h3;
  const balance = calculateKBalance(focusCell, drivers, demands);
  const fare = estimateFare("Comfort", 8.4 + (tick % 10) / 10, 18 + (tick % 6), balance.kBalance, 0);
  const activeRide: RideState = {
    id: "ride_live_2107",
    passengerName: "Elena Park",
    driverId: "drv_1",
    pickup: { lat: 40.7527, lng: -73.9772 },
    dropoff: { lat: 40.7308, lng: -73.9973 },
    status: "active",
    estimate: 720,
    lockedKBalance: balance.kBalance,
    distanceKm: 4.2 + (tick % 40) / 20,
    elapsedMin: 6 + (tick % 28) / 2,
    startedAt: Date.now() - 420_000,
    fare: estimateFare("Comfort", 4.2 + (tick % 40) / 20, 6 + (tick % 28) / 2, balance.kBalance, 0, 720)
  };
  return { generatedAt: new Date().toISOString(), center, drivers, demands, balance, activeRide, fare, cron: { driverPingMs: 10_000, demandWindowMs: 300_000, kBalanceRecalcMs: 30_000, cacheTtlMs: 35_000 } };
}
