import initSqlJs, { type Database } from "sql.js";
import { createTables } from "./schema";

let db: Database | null = null;

export async function getDb(): Promise<Database> {
  if (db) return db;

  const SQL = await initSqlJs({
locateFile: () => "/sql-wasm.wasm",  });

  db = new SQL.Database();
  db.exec(createTables);
  return db;
}