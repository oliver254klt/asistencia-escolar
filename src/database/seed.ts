import { getDb } from "./connection";

export async function seedUsuarios() {
  const db = await getDb();

  const usuarios = [
    { username: "maestro1", password: "1234", rol: "maestro" },
    { username: "maestro2", password: "1234", rol: "maestro" },
    { username: "admin", password: "admin123", rol: "admin" },
  ];

  for (const u of usuarios) {
    db.run(
      "INSERT OR IGNORE INTO usuarios (username, password, rol) VALUES (?, ?, ?)",
      [u.username, u.password, u.rol]
    );
  }
}