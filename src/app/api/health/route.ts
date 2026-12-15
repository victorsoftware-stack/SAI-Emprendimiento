import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "sai-emprendimiento",
    timestamp: new Date().toISOString(),
  });
}
