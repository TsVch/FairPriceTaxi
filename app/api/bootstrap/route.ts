import { NextResponse } from "next/server";
import { buildSnapshot } from "@/lib/simulation";
import { redisMock } from "@/lib/redis-mock";

export async function GET() {
  const snapshot = buildSnapshot();
  for (const driver of snapshot.drivers) redisMock.hset(`driver:${driver.id}`, { h3: driver.h3, online: String(driver.online), free: String(driver.free) }, 35_000);
  for (const demand of snapshot.demands) redisMock.zadd(`demand:${demand.h3}`, demand.createdAt, demand.id, 300_000);
  return NextResponse.json({ ...snapshot, redis: redisMock.inspect() });
}
