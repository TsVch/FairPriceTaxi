import { NextRequest, NextResponse } from "next/server";
import { redisMock } from "@/lib/redis-mock";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const online = Boolean(body.online);
  redisMock.hset(`driver:${body.driverId ?? "drv_1"}`, { online: String(online), free: "true", h3: body.h3 ?? "unknown" }, 35_000);
  return NextResponse.json({ ok: true, online, redis: redisMock.inspect() });
}
