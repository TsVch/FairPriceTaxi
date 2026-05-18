import { NextResponse } from "next/server";
import { buildSnapshot } from "@/lib/simulation";

export async function GET() {
  return NextResponse.json(buildSnapshot());
}
