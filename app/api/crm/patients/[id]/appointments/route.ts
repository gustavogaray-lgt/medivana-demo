import { NextResponse } from "next/server";
import { getMedivanaDb } from "@/lib/crm/db";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const patientId = String(id || "").trim();

  const db = getMedivanaDb();

  // optional: confirm patient exists (helps debugging)
  const patient = db
    .prepare(`SELECT id FROM patients WHERE id = ?`)
    .get(patientId) as { id: string } | undefined;

  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 });
  }

  const appts = db
    .prepare(
      `
      SELECT
        id,
        patient_id,
        provider_name,
        department,
        mode,
        start_at,
        end_at,
        status
      FROM appointments
      WHERE patient_id = ?
      ORDER BY start_at DESC
      `
    )
    .all(patientId);

  return NextResponse.json({
    ok: true,
    patientId,
    appointments: appts,
  });
}