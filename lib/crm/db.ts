// lib/crm/db.ts
import fs from "fs";
import path from "path";
import Database from "better-sqlite3";
import { seedMedivana } from "./seed";

const DB_PATH = path.join(process.cwd(), "data", "medivana.db");
const SCHEMA_PATH = path.join(process.cwd(), "lib", "crm", "schema.sql");

let _db: Database.Database | null = null;

function ensureDir() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function ensureSchema(db: Database.Database) {
  const schema = fs.readFileSync(SCHEMA_PATH, "utf8");
  db.exec(schema);

  // if DB is empty, seed it
  const row = db
    .prepare(`SELECT name FROM sqlite_master WHERE type='table' AND name='patients'`)
    .get();

  if (!row) return; // schema didn't create? should not happen

  const count = db.prepare(`SELECT COUNT(*) as c FROM patients`).get() as { c: number };
  if (count.c === 0) {
    seedMedivana(db);
  }
}

export function getMedivanaDb() {
  if (_db) return _db;

  ensureDir();
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");

  ensureSchema(db);
  _db = db;
  return db;
}

export function resetMedivanaDb() {
  const db = getMedivanaDb();
  seedMedivana(db);
}