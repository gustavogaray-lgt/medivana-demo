import { NextResponse } from "next/server";
import { getMedivanaDb } from "@/lib/crm/db";

export async function GET() {
  const db = getMedivanaDb();

  const id = `A-${Date.now()}`;

  db.prepare(
    `INSERT INTO appointments (id, patient_id, provider_name, department, mode, start_at, end_at, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    "P-1001",
    "Dr. Angela Rivera",
    "Primary Care",
    "Telehealth",
    "2026-02-25T15:00:00.000Z",
    "2026-02-25T15:30:00.000Z",
    "scheduled"
  );

  return NextResponse.json({ ok: true, appointmentId: id });
}