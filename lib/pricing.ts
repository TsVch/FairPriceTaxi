import type { FareBreakdown, Tariff } from "./types";

export const RATE_MATRIX: Record<Tariff, { base: number; km: number; minuteDay: number; minuteNight: number; minuteWeekendDay: number; minuteWeekendNight: number }> = {
  Economy: { base: 80, km: 12, minuteDay: 11, minuteNight: 16.5, minuteWeekendDay: 14.3, minuteWeekendNight: 19.8 },
  Comfort: { base: 120, km: 17, minuteDay: 15, minuteNight: 22.5, minuteWeekendDay: 19.5, minuteWeekendNight: 27 },
  Business: { base: 200, km: 26, minuteDay: 23, minuteNight: 34.5, minuteWeekendDay: 29.9, minuteWeekendNight: 41.4 }
};

export function getKtod(date = new Date()) {
  const day = date.getDay();
  const hour = date.getHours();
  const weekend = day === 0 || day === 6;
  if (weekend) return hour >= 9 && hour < 22 ? 1.3 : 1.5;
  return hour >= 6 && hour < 22 ? 1.0 : 1.3;
}

export function estimateFare(tariff: Tariff, distanceKm: number, minutes: number, kBalance: number, commission = 0.07, estimateCap?: number): FareBreakdown {
  const r = RATE_MATRIX[tariff];
  const ktod = getKtod();
  const minuteRate = ktod >= 1.5 ? r.minuteWeekendNight : ktod >= 1.3 ? r.minuteNight : r.minuteDay;
  const baseFare = r.base;
  const distanceCost = distanceKm * r.km;
  const timeCost = minutes * minuteRate * ktod;
  let finalPrice = baseFare + (distanceCost + timeCost) * kBalance;
  const cap = estimateCap ? estimateCap * 1.2 : undefined;
  const capped = Boolean(cap && finalPrice > cap);
  if (cap) finalPrice = Math.min(finalPrice, cap);
  const platformFee = finalPrice * commission;
  return {
    baseFare,
    distanceCost: round(distanceCost),
    timeCost: round(timeCost),
    ktod,
    kBalance,
    finalPrice: round(finalPrice),
    driverEarnings: round(finalPrice - platformFee),
    platformFee: round(platformFee),
    capped
  };
}

export function round(value: number) { return Math.round(value * 100) / 100; }
