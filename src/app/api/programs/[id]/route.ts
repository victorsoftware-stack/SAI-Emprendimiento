import { NextResponse } from "next/server";
import { INITIAL_PROGRAMS } from "@/lib/programs";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const program = INITIAL_PROGRAMS.find((p) => p.id === id);
  if (!program) {
    return NextResponse.json(
      { error: "Convocatoria no encontrada." },
      { status: 404 }
    );
  }
  return NextResponse.json({ program });
}
