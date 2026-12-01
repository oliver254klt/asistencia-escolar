import { create } from "zustand";

interface SessionState {
  usuario: string | null;
  rol: string | null;
  iniciarSesion: (usuario: string, rol: string) => void;
  cerrarSesion: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  usuario: null,
  rol: null,
  iniciarSesion: (usuario, rol) => set({ usuario, rol }),
  cerrarSesion: () => set({ usuario: null, rol: null }),
}));