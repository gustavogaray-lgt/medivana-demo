import { NextRequest, NextResponse } from "next/server";
import { getMedivanaDb } from "@/lib/crm/db";

export async function POST(req: NextRequest) {
  try {
    const db = getMedivanaDb();
    const body = await req.json();

    const {
      patient_id,
      provider_name,
      department,
      mode,
      start_at,
      end_at,
      status,
    } = body ?? {};

    // Basic validation
    if (!patient_id || !provider_name || !start_at || !end_at) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: patient_id, provider_name, start_at, end_at",
        },
        { status: 400 }
      );
    }

    // Confirm patient exists
    const patient = db
      .prepare(`SELECT id FROM patients WHERE id = ?`)
      .get(String(patient_id).trim());

    if (!patient) {
      return NextResponse.json(
        { error: "Patient not found", patient_id },
        { status: 404 }
      );
    }

    // Overlap check (same provider)
    const overlap = db
      .prepare(
        `
        SELECT id
        FROM appointments
        WHERE provider_name = ?
          AND status IN ('scheduled','confirmed')
          AND NOT (end_at <= ? OR start_at >= ?)
        LIMIT 1
        `
      )
      .get(provider_name, start_at, end_at);

    if (overlap) {
      return NextResponse.json(
        { error: "Time slot not available", conflict: overlap },
        { status: 409 }
      );
    }

    const id = `A-${Date.now()}`;

    // Insert appointment
    db.prepare(
      `
      INSERT INTO appointments
      (id, patient_id, provider_name, department, mode, start_at, end_at, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `
    ).run(
      id,
      patient_id,
      provider_name,
      department ?? "Primary Care",
      mode ?? "Telehealth",
      start_at,
      end_at,
      status ?? "scheduled"
    );

    // Insert activity log (ONLY ONCE — correct schema)
    db.prepare(
      `
      INSERT INTO activity_log
      (id, patient_id, event_type, actor, message, meta_json)
      VALUES (?, ?, ?, ?, ?, ?)
      `
    ).run(
      `L-${Date.now()}`,
      patient_id,
      "appointment.booked",
      "Virtual Agent",
      `Booked appointment with ${provider_name} on ${start_at}`,
      JSON.stringify({ appointmentId: id })
    );

    const created = db
      .prepare(`SELECT * FROM appointments WHERE id = ?`)
      .get(id);

    return NextResponse.json(
      { ok: true, appointment: created },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: "Server error", message: String(err?.message ?? err) },
      { status: 500 }
    );
  }
}