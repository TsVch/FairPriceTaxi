import { NextRequest, NextResponse } from "next/server";
import { calculateKBalance, cellFor } from "@/lib/h3-service";
import { estimateFare } from "@/lib/pricing";
import { buildSnapshot } from "@/lib/simulation";
import type { Tariff } from "@/lib/types";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const pickup = body.pickup ?? { lat: 40.758, lng: -73.9855 };
  const dropoff = body.dropoff ?? { lat: 40.7308, lng: -73.9973 };
  const tariff = (body.tariff ?? "Comfort") as Tariff;
  const snapshot = buildSnapshot();
  const cell = cellFor(pickup.lat, pickup.lng);
  const balance = calculateKBalance(cell, snapshot.drivers, snapshot.demands);
  const distanceKm = Math.max(2, Math.hypot(pickup.lat - dropoff.lat, pickup.lng - dropoff.lng) * 111);
  const minutes = Math.round(distanceKm * 3.4);
  const fare = estimateFare(tariff, distanceKm, minutes, balance.kBalance, 0.03);
  return NextResponse.json({ id: `ride_${crypto.randomUUID()}`, status: "searching", pickup, dropoff, tariff, lockedKBalance: balance.kBalance, estimate: fare.finalPrice, fare, balance });
}
