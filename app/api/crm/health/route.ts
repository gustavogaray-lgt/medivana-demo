import { NextResponse } from "next/server";
import { getMedivanaDb } from "@/lib/crm/db";

export async function GET() {
  const db = getMedivanaDb();

  const patientCount = db
    .prepare("SELECT COUNT(*) as count FROM patients")
    .get() as { count: number };

  return NextResponse.json({
    ok: true,
    patientCount: patientCount.count,
  });
}