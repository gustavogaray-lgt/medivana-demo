import { NextRequest, NextResponse } from "next/server";
import { getMedivanaDb } from "@/lib/crm/db";

export async function GET(req: NextRequest) {
  const db = getMedivanaDb();
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query");

  if (!query) {
    const patients = db.prepare(`
      SELECT id, first_name, last_name, dob, phone, insurance_payer, balance_cents
      FROM patients
      ORDER BY last_name
    `).all();

    return NextResponse.json(patients);
  }

  const patients = db.prepare(`
    SELECT id, first_name, last_name, dob, phone, insurance_payer, balance_cents
    FROM patients
    WHERE first_name LIKE ?
       OR last_name LIKE ?
       OR phone LIKE ?
    ORDER BY last_name
  `).all(`%${query}%`, `%${query}%`, `%${query}%`);

  return NextResponse.json(patients);
}