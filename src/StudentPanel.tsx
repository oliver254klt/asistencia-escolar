import { useEffect, useState, type FormEvent } from "react";
import type { Estudiante } from "./database/studentRepository";
import { useStudentStore } from "./store/studentStore";

const vacio = { matricula: "", nombre: "", apellido: "", curso: "", seccion: "" };

export default function StudentPanel() {
  const { estudiantes, cargar, crear, actualizar, eliminar } = useStudentStore();
  const [form, setForm] = useState(vacio);
  const [editandoId, setEditandoId] = useState<number | null>(null);

  useEffect(() => {
    cargar();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (editandoId === null) {
      await crear(form);
    } else {
      await actualizar(editandoId, form);
    }
    setForm(vacio);
    setEditandoId(null);
  }

  function handleEditar(est: Estudiante) {
    setEditandoId(est.id);
    setForm({
      matricula: est.matricula,
      nombre: est.nombre,
      apellido: est.apellido,
      curso: est.curso,
      seccion: est.seccion,
    });
  }

  async function handleEliminar(id: number) {
    await eliminar(id);
  }

  return (
    <div>
      <h2>Estudiantes</h2>

      <form onSubmit={handleSubmit}>
        {(Object.keys(vacio) as (keyof typeof vacio)[]).map((campo) => (
          <div key={campo}>
            <input
              placeholder={campo}
              value={form[campo]}
              onChange={(e) => setForm({ ...form, [campo]: e.target.value })}
              required
            />
          </div>
        ))}
        <button type="submit">
          {editandoId === null ? "Registrar" : "Guardar cambios"}
        </button>
      </form>

      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Matrícula</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Curso</th>
            <th>Sección</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((est) => (
            <tr key={est.id}>
              <td>{est.matricula}</td>
              <td>{est.nombre}</td>
              <td>{est.apellido}</td>
              <td>{est.curso}</td>
              <td>{est.seccion}</td>
              <td>
                <button onClick={() => handleEditar(est)}>Editar</button>{" "}
                <button onClick={() => handleEliminar(est.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}