PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS patients (
  id TEXT PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  dob TEXT NOT NULL,                 -- YYYY-MM-DD
  phone TEXT,
  email TEXT,
  address TEXT,
  insurance_payer TEXT,
  insurance_member_id TEXT,
  balance_cents INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  patient_id TEXT NOT NULL,
  provider_name TEXT NOT NULL,
  department TEXT,
  mode TEXT NOT NULL,                -- Telehealth | In-person
  start_at TEXT NOT NULL,            -- ISO string
  end_at TEXT,
  status TEXT NOT NULL DEFAULT 'scheduled',  -- scheduled | cancelled | completed
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tickets (
  id TEXT PRIMARY KEY,
  patient_id TEXT NOT NULL,
  type TEXT NOT NULL,                -- billing | escalation | rx_refill | general
  status TEXT NOT NULL DEFAULT 'open',-- open | pending | resolved | closed
  subject TEXT NOT NULL,
  details TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS prescriptions (
  id TEXT PRIMARY KEY,
  patient_id TEXT NOT NULL,
  medication TEXT NOT NULL,
  dosage TEXT,
  status TEXT NOT NULL DEFAULT 'active',   -- active | refill_requested | refilled | cancelled
  last_filled_at TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS insurance_checks (
  id TEXT PRIMARY KEY,
  patient_id TEXT NOT NULL,
  payer TEXT NOT NULL,
  member_id TEXT,
  status TEXT NOT NULL,              -- verified | denied | needs_info
  copay_cents INTEGER,
  notes TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS activity_log (
  id TEXT PRIMARY KEY,
  patient_id TEXT,
  actor TEXT NOT NULL,               -- "Virtual Agent" | "AE" | etc.
  event_type TEXT NOT NULL,          -- appointment_booked, appointment_rescheduled, insurance_verified, ticket_created...
  message TEXT NOT NULL,
  meta_json TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_patients_name ON patients(last_name, first_name);
CREATE INDEX IF NOT EXISTS idx_appts_patient ON appointments(patient_id, start_at);
CREATE INDEX IF NOT EXISTS idx_activity_patient ON activity_log(patient_id, created_at);