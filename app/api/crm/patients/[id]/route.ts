import { NextRequest, NextResponse } from "next/server";
import { getMedivanaDb } from "@/lib/crm/db";

type ParamsPromise = Promise<{ id: string }>;

export async function GET(
  _req: NextRequest,
  { params }: { params: ParamsPromise }
) {
  try {
    const { id } = await params; // ✅ required in newer Next.js
    const requestedId = id;

    const db = getMedivanaDb();

    // Normalize common dash/whitespace copy-paste issues
    const normalizedRequested = requestedId
      .replaceAll("–", "-")
      .replaceAll("—", "-")
      .trim();

    // Also normalize stored IDs in SQL (just in case seed inserted an en-dash)
    const patient = db
      .prepare(
        `SELECT *
         FROM patients
         WHERE replace(replace(trim(id),'–','-'),'—','-') = ?`
      )
      .get(normalizedRequested);

    if (!patient) {
      const sampleIds = db
        .prepare(`SELECT id, first_name, last_name FROM patients LIMIT 10`)
        .all();

      return NextResponse.json(
        {
          error: "Patient not found",
          requestedId,
          normalizedRequested,
          sampleIds,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ patient });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Server error", message: String(err?.message ?? err) },
      { status: 500 }
    );
  }
}