// lib/crm/seed.ts
import type Database from "better-sqlite3";

function cents(dollars: number) {
  return Math.round(dollars * 100);
}

export function seedMedivana(db: Database.Database) {
  // wipe tables (order matters because FK)
  db.exec(`
    PRAGMA foreign_keys = OFF;
    DELETE FROM activity_log;
    DELETE FROM insurance_checks;
    DELETE FROM prescriptions;
    DELETE FROM tickets;
    DELETE FROM appointments;
    DELETE FROM patients;
    PRAGMA foreign_keys = ON;
  `);

  const insertPatient = db.prepare(`
    INSERT INTO patients (
      id, first_name, last_name, dob, phone, email, address,
      insurance_payer, insurance_member_id, balance_cents
    ) VALUES (
      @id, @first_name, @last_name, @dob, @phone, @email, @address,
      @insurance_payer, @insurance_member_id, @balance_cents
    )
  `);

  const insertPrescription = db.prepare(`
    INSERT INTO prescriptions (
      id, patient_id, medication, dosage, status, last_filled_at
    ) VALUES (
      @id, @patient_id, @medication, @dosage, @status, @last_filled_at
    )
  `);

  const insertAppointment = db.prepare(`
    INSERT INTO appointments (
      id, patient_id, provider_name, department, mode, start_at, end_at, status
    ) VALUES (
      @id, @patient_id, @provider_name, @department, @mode, @start_at, @end_at, @status
    )
  `);

  const insertActivity = db.prepare(`
    INSERT INTO activity_log (id, patient_id, actor, event_type, message, meta_json)
    VALUES (@id, @patient_id, @actor, @event_type, @message, @meta_json)
  `);

  // Patients
  insertPatient.run({
    id: "P-1001",
    first_name: "Leo",
    last_name: "Martinez",
    dob: "1988-03-12",
    phone: "555-123-4567",
    email: "leo.martinez@example.com",
    address: "5910 Harrison Ave, Cincinnati, OH",
    insurance_payer: "BlueShield PPO",
    insurance_member_id: "BS-88312",
    balance_cents: cents(45.0),
  });

  insertPatient.run({
    id: "P-1002",
    first_name: "Alice",
    last_name: "Clark",
    dob: "1992-07-18",
    phone: "555-222-0101",
    email: "alice.clark@example.com",
    address: "24 Billby Rd, Lawrenceburg, IN",
    insurance_payer: "Aetna",
    insurance_member_id: "AE-11290",
    balance_cents: cents(0),
  });

  insertPatient.run({
    id: "P-1003",
    first_name: "John",
    last_name: "Smith",
    dob: "1979-11-02",
    phone: "555-888-9090",
    email: "john.smith@example.com",
    address: "410 Market St, Dayton, OH",
    insurance_payer: "UnitedHealthcare",
    insurance_member_id: "UH-90122",
    balance_cents: cents(120.5),
  });

  // Prescription
  insertPrescription.run({
    id: "RX-2001",
    patient_id: "P-1001",
    medication: "Atorvastatin",
    dosage: "10mg daily",
    status: "active",
    last_filled_at: "2026-01-18",
  });

  // Optional initial appointment
  insertAppointment.run({
    id: "A-3001",
    patient_id: "P-1001",
    provider_name: "Dr. Angela Rivera",
    department: "Cardiology",
    mode: "Telehealth",
    start_at: "2026-10-22T10:00:00-04:00",
    end_at: "2026-10-22T10:30:00-04:00",
    status: "scheduled",
  });

  // Activity
  insertActivity.run({
    id: "EV-4001",
    patient_id: "P-1001",
    actor: "Virtual Agent",
    event_type: "patient_profile_loaded",
    message: "Fetched patient profile for Leo Martinez.",
    meta_json: JSON.stringify({ patientId: "P-1001" }),
  });

  insertActivity.run({
    id: "EV-4002",
    patient_id: "P-1001",
    actor: "Virtual Agent",
    event_type: "insurance_verified",
    message: "Verified BlueShield PPO insurance coverage.",
    meta_json: JSON.stringify({ payer: "BlueShield PPO", status: "verified" }),
  });

  insertActivity.run({
    id: "EV-4003",
    patient_id: "P-1001",
    actor: "Virtual Agent",
    event_type: "appointment_booked",
    message: "Booked telehealth appointment with Dr. Rivera for Wed, Oct 22 at 10:00 AM.",
    meta_json: JSON.stringify({ appointmentId: "A-3001" }),
  });
}