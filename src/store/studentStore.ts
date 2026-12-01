import { create } from "zustand";
import {
  listarEstudiantes,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante,
  type Estudiante,
} from "../database/studentRepository";

interface StudentState {
  estudiantes: Estudiante[];
  cargar: () => Promise<void>;
  crear: (datos: Omit<Estudiante, "id">) => Promise<void>;
  actualizar: (id: number, datos: Omit<Estudiante, "id">) => Promise<void>;
  eliminar: (id: number) => Promise<void>;
}

export const useStudentStore = create<StudentState>((set, get) => ({
  estudiantes: [],

  cargar: async () => {
    set({ estudiantes: await listarEstudiantes() });
  },

  crear: async (datos) => {
    await crearEstudiante(datos);
    await get().cargar();
  },

  actualizar: async (id, datos) => {
    await actualizarEstudiante(id, datos);
    await get().cargar();
  },

  eliminar: async (id) => {
    await eliminarEstudiante(id);
    await get().cargar();
  },
}));