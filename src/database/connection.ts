import initSqlJs, { type Database } from "sql.js";
import { createTables } from "./schema";

const STORAGE_KEY = "asistencia-escolar-db";

let db: Database | null = null;

export async function getDb(): Promise<Database> {
  if (db) return db;

  const SQL = await initSqlJs({
    locateFile: () => "/sql-wasm.wasm",
  });

  const guardada = localStorage.getItem(STORAGE_KEY);
  if (guardada) {
    const bytes = Uint8Array.from(atob(guardada), (c) => c.charCodeAt(0));
    db = new SQL.Database(bytes);
  } else {
    db = new SQL.Database();
  }

  db.exec(createTables);
  guardarEnStorage();
  return db;
}

// Guarda la base completa en localStorage
export function guardarEnStorage() {
  if (!db) return;
  const bytes = db.export();
  let binario = "";
  bytes.forEach((b) => (binario += String.fromCharCode(b)));
  localStorage.setItem(STORAGE_KEY, btoa(binario));
}