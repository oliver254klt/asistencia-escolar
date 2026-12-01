import { getDb } from "./connection";

export interface Asistencia {
  id: number;
  estudiante_id: number;
  fecha: string;
  estado: "presente" | "ausente";
}

export async function obtenerAsistenciasPorFecha(fecha: string): Promise<Asistencia[]> {
  const db = await getDb();
  const resultado = db.exec(
    "SELECT id, estudiante_id, fecha, estado FROM asistencias WHERE fecha = ?",
    [fecha]
  );
  if (resultado.length === 0) return [];
  return resultado[0].values.map(([id, estudiante_id, fecha, estado]) => ({
    id: id as number,
    estudiante_id: estudiante_id as number,
    fecha: fecha as string,
    estado: estado as "presente" | "ausente",
  }));
}

export async function guardarAsistencia(
  estudianteId: number,
  fecha: string,
  estado: "presente" | "ausente"
): Promise<void> {
  const db = await getDb();
  // Si ya existe un registro de ese estudiante en esa fecha, lo actualiza
  const existe = db.exec(
    "SELECT id FROM asistencias WHERE estudiante_id = ? AND fecha = ?",
    [estudianteId, fecha]
  );
  if (existe.length > 0) {
    db.run("UPDATE asistencias SET estado = ? WHERE estudiante_id = ? AND fecha = ?", [
      estado,
      estudianteId,
      fecha,
    ]);
  } else {
    db.run("INSERT INTO asistencias (estudiante_id, fecha, estado) VALUES (?, ?, ?)", [
      estudianteId,
      fecha,
      estado,
    ]);
  }
}

export async function eliminarAsistencia(id: number): Promise<void> {
  const db = await getDb();
  db.run("DELETE FROM asistencias WHERE id = ?", [id]);
}