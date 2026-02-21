"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type Patient = {
  id: string;
  first_name: string;
  last_name: string;
  dob?: string;
  phone?: string;
  email?: string;
  address?: string;
  insurance_payer?: string;
  insurance_member_id?: string;
  balance_cents?: number;
};

type Appointment = {
  id: string;
  patient_id: string;
  provider_name: string;
  department?: string;
  mode?: string;
  start_at: string; // ISO
  end_at: string; // ISO
  status: string;
};

type Activity = {
  id: string;
  patient_id: string;
  type?: string;
  message: string;
  created_at: string;
  actor?: string;
};

const PATIENT_ID = "P-1001";
const POLL_MS = 5000;

function dollars(cents?: number) {
  if (cents == null) return "$0.00";
  return `$${(cents / 100).toFixed(2)}`;
}

function fmtShortDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

function fmtTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

function groupAppointmentsByDay(appts: Appointment[]) {
  const map = new Map<string, Appointment[]>();
  for (const a of appts) {
    const key = new Date(a.start_at).toISOString().slice(0, 10); // YYYY-MM-DD
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(a);
  }
  // sort groups by date asc
  const keys = Array.from(map.keys()).sort((a, b) => a.localeCompare(b));
  return keys.map((k) => ({
    dayKey: k,
    label: fmtShortDate(k + "T00:00:00.000Z"),
    items: map
      .get(k)!
      .slice()
      .sort((a, b) => new Date(a.start_at).getTime() - new Date(b.start_at).getTime()),
  }));
}

export default function MedivanaCRMWrapperPage() {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [tab, setTab] = useState<"Appointments" | "Insurance" | "Tickets" | "Billing" | "Rx Refill">("Appointments");
  const [query, setQuery] = useState("leo mart");
  const [polling, setPolling] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<number>(Date.now());

  const timerRef = useRef<number | null>(null);

  async function fetchPatient() {
    const res = await fetch(`/api/crm/patients/${PATIENT_ID}`, { cache: "no-store" });
    const j = await res.json();
    if (res.ok && j.patient) setPatient(j.patient);
  }

  async function fetchAppointments() {
    const res = await fetch(`/api/crm/patients/${PATIENT_ID}/appointments`, { cache: "no-store" });
    const j = await res.json();
    if (res.ok && j.appointments) setAppointments(j.appointments);
  }

  async function fetchActivity() {
    // Prefer nested route; fall back to query route if your project uses it.
    try {
      const res = await fetch(`/api/crm/patients/${PATIENT_ID}/activity`, { cache: "no-store" });
      const j = await res.json();
      if (res.ok && j.activity) {
        setActivity(j.activity);
        return;
      }
    } catch {
      // ignore
    }

    try {
      const res2 = await fetch(`/api/crm/activity?patient_id=${PATIENT_ID}`, { cache: "no-store" });
      const j2 = await res2.json();
      if (res2.ok && j2.activity) setActivity(j2.activity);
    } catch {
      // ignore
    }
  }

  async function refreshAll() {
    await Promise.all([fetchPatient(), fetchAppointments(), fetchActivity()]);
    setLastUpdated(Date.now());
  }

  useEffect(() => {
    refreshAll();

    if (polling) {
      timerRef.current = window.setInterval(() => refreshAll(), POLL_MS);
    }

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [polling]);

  const grouped = useMemo(() => groupAppointmentsByDay(appointments), [appointments]);

  const patientName = patient ? `${patient.first_name} ${patient.last_name}` : "Loading...";
  const dob = patient?.dob ? new Date(patient.dob).toLocaleDateString() : "—";

  // A fake “site” left side background (this is what your 2nd screenshot shows)
  return (
    <div className="min-h-screen bg-[#0b0c10] text-white">
      <div className="relative min-h-screen">
        {/* LEFT: marketing page */}
        <div className="min-h-screen pr-[420px]">
          {/* top nav */}
          <div className="px-8 pt-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-cyan-400/90 to-blue-600/90 shadow" />
                <div className="font-semibold tracking-wide">MEDIVANA</div>
              </div>

              <div className="hidden md:flex items-center gap-7 text-sm text-white/70">
                <a className="hover:text-white" href="#">
                  Home
                </a>
                <a className="hover:text-white" href="#">
                  Solutions
                </a>
                <a className="hover:text-white" href="#">
                  Features
                </a>
                <a className="hover:text-white" href="#">
                  About
                </a>
                <a className="hover:text-white" href="#">
                  Contact
                </a>
              </div>
            </div>
          </div>

          {/* hero */}
          <div className="px-8 pt-16 pb-16">
            <div className="max-w-4xl">
              <div className="text-6xl font-semibold leading-[1.05]">
                Innovative
                <br />
                Healthcare Solutions
              </div>

              <div className="mt-5 max-w-xl text-white/70">
                Empowering healthcare with advanced technology and seamless integration.
              </div>

              <div className="mt-8">
                <button className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold hover:bg-blue-500">
                  Get Started
                </button>
              </div>

              <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <div className="text-sm font-semibold">Remote Patient Monitoring</div>
                  <div className="mt-2 text-sm text-white/70">
                    Modern monitoring workflows with integrated outreach and alerts.
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <div className="text-sm font-semibold">Care Coordination</div>
                  <div className="mt-2 text-sm text-white/70">
                    Streamline referrals, scheduling, and patient communication.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* subtle background */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,180,255,0.20),transparent_40%),radial-gradient(circle_at_65%_35%,rgba(120,60,255,0.25),transparent_45%),radial-gradient(circle_at_35%_70%,rgba(0,255,200,0.12),transparent_40%)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0c10] via-[#0b0c10] to-[#07080b]" />
          </div>
        </div>

        {/* RIGHT: CRM side panel */}
        <div className="absolute right-0 top-0 h-full w-[420px] border-l border-black/30 bg-white text-black shadow-2xl">
          {/* panel header */}
          <div className="flex items-center justify-between px-5 pt-5">
            <div className="text-xl font-semibold">Medivana CRM</div>
            <div className="flex items-center gap-2 text-gray-500">
              <button
                className="rounded-md border border-gray-200 px-2 py-1 text-xs hover:bg-gray-50"
                title="Refresh"
                onClick={() => refreshAll()}
              >
                ↻
              </button>
              <button
                className="rounded-md border border-gray-200 px-2 py-1 text-xs hover:bg-gray-50"
                title="Toggle live updates"
                onClick={() => setPolling((p) => !p)}
              >
                {polling ? "●" : "○"}
              </button>
              <button className="rounded-md border border-gray-200 px-2 py-1 text-xs hover:bg-gray-50" title="Close">
                ✕
              </button>
            </div>
          </div>

          {/* search */}
          <div className="px-5 pt-4">
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
              <span className="text-gray-400">🔎</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Search patient..."
              />
              <button className="text-gray-400 hover:text-gray-600" onClick={() => setQuery("")} title="Clear">
                ✕
              </button>
            </div>
          </div>

          {/* patient card */}
          <div className="px-5 pt-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-4">
              <div className="flex items-start gap-3">
                {/* avatar placeholder */}
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-gray-200 to-gray-100 border border-gray-200 flex items-center justify-center text-gray-500">
                  👤
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-semibold">{patientName}</div>
                      <div className="mt-1 text-xs text-gray-500">Born {dob}</div>
                    </div>
                    <div className="text-xs text-gray-500">Balance</div>
                  </div>

                  <div className="mt-1 flex items-start justify-between">
                    <div className="text-sm text-gray-700">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">📞</span>
                        <span>{patient?.phone ?? "—"}</span>
                      </div>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-gray-400">🛡️</span>
                        <span>{patient?.insurance_payer ?? "—"}</span>
                      </div>
                    </div>
                    <div className="text-lg font-semibold">{dollars(patient?.balance_cents)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* tabs */}
          <div className="px-5 pt-4">
            <div className="flex items-center gap-4 text-sm">
              {(["Appointments", "Insurance", "Tickets", "Billing", "Rx Refill"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`pb-2 border-b-2 ${
                    tab === t ? "border-blue-600 text-blue-600 font-medium" : "border-transparent text-gray-500"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* content area */}
          <div className="px-5 pt-4 pb-5 overflow-auto" style={{ height: "calc(100vh - 250px)" }}>
            {tab !== "Appointments" ? (
              <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600">
                <div className="font-semibold text-gray-800">{tab}</div>
                <div className="mt-2">Demo content placeholder (the screenshot shows tabs, not necessarily built yet).</div>
              </div>
            ) : (
              <>
                {/* appointments grouped */}
                {grouped.length === 0 ? (
                  <div className="text-sm text-gray-500">No appointments found.</div>
                ) : (
                  <div className="space-y-4">
                    {grouped.map((g) => (
                      <div key={g.dayKey}>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-semibold text-gray-800">{g.label}</div>
                          <div className="flex items-center gap-2 text-gray-400">
                            <button className="rounded border border-gray-200 px-2 py-1 text-xs hover:bg-gray-50" title="Filter">
                              ⛭
                            </button>
                            <button className="rounded border border-gray-200 px-2 py-1 text-xs hover:bg-gray-50" title="Export">
                              ⤓
                            </button>
                          </div>
                        </div>

                        <div className="mt-2 space-y-2">
                          {g.items.map((a) => (
                            <div key={a.id} className="rounded-xl border border-gray-200 bg-white p-3">
                              <div className="flex items-start gap-3">
                                <div className="h-10 w-10 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500">
                                  👨‍⚕️
                                </div>

                                <div className="flex-1">
                                  <div className="flex items-start justify-between gap-3">
                                    <div className="font-semibold text-gray-900">{a.provider_name}</div>
                                    <div className="text-xs text-gray-500">{a.mode ?? "—"}</div>
                                  </div>

                                  <div className="mt-1 text-sm text-gray-700">
                                    {fmtShortDate(a.start_at)} {fmtTime(a.start_at)}
                                  </div>

                                  <div className="mt-1 text-xs text-gray-500">{a.department ?? "—"}</div>
                                </div>

                                <div className="flex flex-col items-end gap-2">
                                  <div className="text-xs text-gray-500">{a.status}</div>
                                  <button
                                    className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                                    onClick={() => {
                                      alert(`Reschedule clicked for ${a.id} (UI demo button)`);
                                    }}
                                  >
                                    Reschedule
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* activity log */}
                <div className="mt-5 rounded-xl border border-gray-200 bg-white">
                  <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
                    <div className="font-semibold text-gray-900">Activity Log</div>
                    <button
                      className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:bg-gray-50"
                      onClick={() => refreshAll()}
                    >
                      Refresh
                    </button>
                  </div>

                  <div className="p-4 space-y-3">
                    {activity.length === 0 ? (
                      <div className="text-sm text-gray-500">No activity yet.</div>
                    ) : (
                      activity.slice(0, 20).map((e) => (
                        <div key={e.id} className="flex items-start gap-3">
                          <div className="mt-0.5 h-5 w-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs">
                            ✓
                          </div>
                          <div className="flex-1">
                            <div className="text-sm text-gray-900">{e.message}</div>
                            <div className="mt-1 text-xs text-gray-500">
                              {e.actor ? `${e.actor} • ` : ""}
                              {new Date(e.created_at).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* reset demo data (UI only) */}
                <div className="mt-4 flex justify-end">
                  <button
                    className="rounded-full border border-gray-200 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50"
                    onClick={() => alert("Reset Demo Data button clicked (wire to your reset endpoint if you have one).")}
                  >
                    Reset Demo Data
                  </button>
                </div>

                <div className="mt-4 text-[11px] text-gray-400">
                  Live: {polling ? "on" : "off"} • Poll: {POLL_MS / 1000}s • Last updated:{" "}
                  {new Date(lastUpdated).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}