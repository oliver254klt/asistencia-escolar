import { useEffect, useState } from "react";
import { listarEstudiantes, type Estudiante } from "./database/studentRepository";
import {
  obtenerAsistenciasPorFecha,
  guardarAsistencia,
  eliminarAsistencia,
  type Asistencia,
} from "./database/attendanceRepository";

type Estado = "presente" | "ausente";

export default function HistoryPanel({ puedeEliminar }: { puedeEliminar: boolean }) {
  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);
  const [asistencias, setAsistencias] = useState<Asistencia[]>([]);

  async function cargar() {
    setEstudiantes(await listarEstudiantes());
    setAsistencias(await obtenerAsistenciasPorFecha(fecha));
  }

  useEffect(() => {
    cargar();
  }, [fecha]);

  function registroDe(estudianteId: number): Asistencia | undefined {
    return asistencias.find((a) => a.estudiante_id === estudianteId);
  }

  async function cambiarEstado(estudianteId: number, estado: Estado) {
    await guardarAsistencia(estudianteId, fecha, estado);
    await cargar();
  }

  async function handleEliminar(id: number) {
    await eliminarAsistencia(id);
    await cargar();
  }

  return (
    <div>
      <h2>Historial de asistencia</h2>
      <label>
        Fecha:{" "}
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
      </label>

      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Matrícula</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((est) => {
            const registro = registroDe(est.id);
            return (
              <tr key={est.id}>
                <td>{est.matricula}</td>
                <td>{est.nombre}</td>
                <td>{est.apellido}</td>
                <td>{registro ? registro.estado : "sin registro"}</td>
                <td>
                  {registro ? (
                    <>
                      <button onClick={() => cambiarEstado(est.id, "presente")}>
                        Marcar presente
                      </button>{" "}
                      <button onClick={() => cambiarEstado(est.id, "ausente")}>
                        Marcar ausente
                      </button>{" "}
                      {puedeEliminar && (
                        <button onClick={() => handleEliminar(registro.id)}>Eliminar</button>
                      )}
                    </>
                  ) : (
                    <button onClick={() => cambiarEstado(est.id, "presente")}>
                      Registrar presente
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}