import { useState, type FormEvent } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { getDb } from "./database/connection";
import { useSessionStore } from "./store/sessionStore";
import StudentPanel from "./StudentPanel";
import AttendancePanel from "./AttendancePanel";
import HistoryPanel from "./HistoryPanel";

function Inicio({ usuario, rol }: { usuario: string; rol: string }) {
  return (
    <div>
      <h2>Inicio</h2>
      <p>
        Bienvenido, {usuario} ({rol})
      </p>
      <p>Usa el menú de arriba para navegar.</p>
    </div>
  );
}

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const usuario = useSessionStore((s) => s.usuario);
  const rol = useSessionStore((s) => s.rol);
  const iniciarSesion = useSessionStore((s) => s.iniciarSesion);
  const cerrarSesion = useSessionStore((s) => s.cerrarSesion);

  const esAdmin = rol === "admin";

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    const db = await getDb();
    const stmt = db.prepare(
      "SELECT username, rol FROM usuarios WHERE username = ? AND password = ?"
    );
    stmt.bind([username, password]);
    const encontrado = stmt.step();
    const fila = encontrado ? stmt.getAsObject() : null;
    stmt.free();

    if (fila) {
      iniciarSesion(fila.username as string, fila.rol as string);
      setError("");
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  }

  function handleLogout() {
    cerrarSesion();
    setUsername("");
    setPassword("");
  }

  if (!usuario) {
    return (
      <div>
        <h1>Registro de Asistencia Escolar</h1>
        <h2>Iniciar sesión</h2>
        <form onSubmit={handleLogin}>
          <div>
            <label>
              Usuario:{" "}
              <input value={username} onChange={(e) => setUsername(e.target.value)} />
            </label>
          </div>
          <div>
            <label>
              Contraseña:{" "}
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          </div>
          <button type="submit">Entrar</button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    );
  }

  return (
    <div>
      <h1>Registro de Asistencia Escolar</h1>
      <nav style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        <Link to="/">Inicio</Link>
        {esAdmin && <Link to="/estudiantes">Estudiantes</Link>}
        <Link to="/asistencia">Asistencia</Link>
        <Link to="/historial">Historial</Link>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </nav>
      <hr />
      <Routes>
        <Route path="/" element={<Inicio usuario={usuario} rol={rol ?? ""} />} />
        <Route
          path="/estudiantes"
          element={esAdmin ? <StudentPanel /> : <p>No tienes permiso para ver esta página.</p>}
        />
        <Route path="/asistencia" element={<AttendancePanel />} />
        <Route path="/historial" element={<HistoryPanel puedeEliminar={esAdmin} />} />
      </Routes>
    </div>
  );
}

export default App;