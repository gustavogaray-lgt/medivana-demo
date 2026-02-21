import { NextResponse } from "next/server";
import { getMedivanaDb } from "@/lib/crm/db";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = getMedivanaDb();

  const logs = db
    .prepare(`
      SELECT *
      FROM activity_log
      WHERE patient_id = ?
      ORDER BY created_at DESC
      LIMIT 50
    `)
    .all(id);

  return NextResponse.json({ ok: true, logs });
}