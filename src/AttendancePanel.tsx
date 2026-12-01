import { useEffect, useState } from "react";
import { listarEstudiantes, type Estudiante } from "./database/studentRepository";
import {
  obtenerAsistenciasPorFecha,
  guardarAsistencia,
} from "./database/attendanceRepository";

type Estado = "presente" | "ausente";

export default function AttendancePanel() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);
  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [marcas, setMarcas] = useState<Record<number, Estado>>({});
  const [mensaje, setMensaje] = useState("");

  async function cargar() {
    const lista = await listarEstudiantes();
    setEstudiantes(lista);
    const asistencias = await obtenerAsistenciasPorFecha(fecha);
    const mapa: Record<number, Estado> = {};
    asistencias.forEach((a) => {
      mapa[a.estudiante_id] = a.estado;
    });
    setMarcas(mapa);
    setMensaje("");
  }

  useEffect(() => {
    cargar();
  }, [fecha]);

  function marcar(estudianteId: number, estado: Estado) {
    setMarcas({ ...marcas, [estudianteId]: estado });
  }

  async function guardarTodo() {
    for (const est of estudiantes) {
      const estado = marcas[est.id];
      if (estado) {
        await guardarAsistencia(est.id, fecha, estado);
      }
    }
    setMensaje("Asistencia guardada");
  }

  return (
    <div>
      <h2>Pasar asistencia</h2>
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
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((est) => (
            <tr key={est.id}>
              <td>{est.matricula}</td>
              <td>{est.nombre}</td>
              <td>{est.apellido}</td>
              <td>
                <button
                  onClick={() => marcar(est.id, "presente")}
                  style={{ fontWeight: marcas[est.id] === "presente" ? "bold" : "normal" }}
                >
                  Presente
                </button>{" "}
                <button
                  onClick={() => marcar(est.id, "ausente")}
                  style={{ fontWeight: marcas[est.id] === "ausente" ? "bold" : "normal" }}
                >
                  Ausente
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={guardarTodo}>Guardar asistencia</button>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}