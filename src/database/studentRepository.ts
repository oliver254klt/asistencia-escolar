import { getDb, guardarEnStorage } from "./connection";

export interface Estudiante {
  id: number;
  matricula: string;
  nombre: string;
  apellido: string;
  curso: string;
  seccion: string;
}

export async function listarEstudiantes(): Promise<Estudiante[]> {
  const db = await getDb();
  const resultado = db.exec(
    "SELECT id, matricula, nombre, apellido, curso, seccion FROM estudiantes ORDER BY apellido, nombre"
  );
  if (resultado.length === 0) return [];
  return resultado[0].values.map(([id, matricula, nombre, apellido, curso, seccion]) => ({
    id: id as number,
    matricula: matricula as string,
    nombre: nombre as string,
    apellido: apellido as string,
    curso: curso as string,
    seccion: seccion as string,
  }));
}

export async function crearEstudiante(datos: Omit<Estudiante, "id">): Promise<void> {
  const db = await getDb();
  db.run(
    "INSERT INTO estudiantes (matricula, nombre, apellido, curso, seccion) VALUES (?, ?, ?, ?, ?)",
    [datos.matricula, datos.nombre, datos.apellido, datos.curso, datos.seccion]
  );
  guardarEnStorage();
}

export async function actualizarEstudiante(
  id: number,
  datos: Omit<Estudiante, "id">
): Promise<void> {
  const db = await getDb();
  db.run(
    "UPDATE estudiantes SET matricula = ?, nombre = ?, apellido = ?, curso = ?, seccion = ? WHERE id = ?",
    [datos.matricula, datos.nombre, datos.apellido, datos.curso, datos.seccion, id]
  );
  guardarEnStorage();
}

export async function eliminarEstudiante(id: number): Promise<void> {
  const db = await getDb();
  db.run("DELETE FROM estudiantes WHERE id = ?", [id]);
  guardarEnStorage();
}