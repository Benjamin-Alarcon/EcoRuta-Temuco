import { useEffect, useState } from "react";
import { API_URL } from "../api.js";

export default function SolicitudesEmprendimiento() {
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [ocupadaId, setOcupadaId] = useState(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargarSolicitudes() {
      try {
        const respuesta = await fetch(`${API_URL}/solicitudesEmprendimiento`);
        if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
        const datos = await respuesta.json();
        if (activo) setSolicitudes(Array.isArray(datos) ? datos : []);
      } catch {
        if (activo) setError("No se pudieron cargar las solicitudes. ¿Está corriendo la API?");
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargarSolicitudes();
    return () => {
      activo = false;
    };
  }, []);

  async function aprobar(solicitud) {
    setError("");
    setMensaje("");
    setOcupadaId(solicitud.id);

    try {
      const publicacion = await fetch(`${API_URL}/emprendimientos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: solicitud.nombre,
          correo: solicitud.correo,
          descripcion: solicitud.descripcion,
          numero: solicitud.numero,
        }),
      });
      if (publicacion.status !== 201) {
        throw new Error(`La API respondió ${publicacion.status} al publicar`);
      }

      const borrado = await fetch(
        `${API_URL}/solicitudesEmprendimiento/${solicitud.id}`,
        { method: "DELETE" },
      );
      if (!borrado.ok) {
        setSolicitudes((actuales) => actuales.filter((item) => item.id !== solicitud.id));
        setMensaje(
          `"${solicitud.nombre}" ya se publicó, pero no se pudo retirar su solicitud. Revisa la lista antes de volver a aprobarla.`,
        );
        return;
      }

      setSolicitudes((actuales) => actuales.filter((item) => item.id !== solicitud.id));
      setMensaje(`"${solicitud.nombre}" se publicó correctamente.`);
    } catch {
      setError(`No se pudo aprobar "${solicitud.nombre}".`);
    } finally {
      setOcupadaId(null);
    }
  }

  async function rechazar(solicitud) {
    setError("");
    setMensaje("");
    setOcupadaId(solicitud.id);

    try {
      const respuesta = await fetch(
        `${API_URL}/solicitudesEmprendimiento/${solicitud.id}`,
        { method: "DELETE" },
      );
      if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
      setSolicitudes((actuales) => actuales.filter((item) => item.id !== solicitud.id));
      setMensaje(`Se eliminó la solicitud de "${solicitud.nombre}".`);
    } catch {
      setError(`No se pudo eliminar la solicitud de "${solicitud.nombre}".`);
    } finally {
      setOcupadaId(null);
    }
  }

  return (
    <section className="gestion-emprendimientos" aria-labelledby="titulo-solicitudes">
      <h3 id="titulo-solicitudes">Solicitudes de emprendimientos</h3>

      {cargando && <p className="estado" role="status">Cargando solicitudes…</p>}
      {error && <p className="estado error" role="alert">{error}</p>}
      {mensaje && <p className="estado" role="status">{mensaje}</p>}

      {!cargando && !error && solicitudes.length === 0 && (
        <p>No hay solicitudes pendientes.</p>
      )}

      {!cargando && !error && solicitudes.length > 0 && (
        <ul>
          {solicitudes.map((solicitud) => (
            <li key={solicitud.id} className="emprendimiento-admin">
              <strong>{solicitud.nombre}</strong>
              <p>{solicitud.descripcion}</p>
              <p>
                <a href={`mailto:${solicitud.correo}`}>{solicitud.correo}</a>
                {" · "}{solicitud.numero}
              </p>
              <p>Recibida: {solicitud.fecha}</p>
              <button
                type="button"
                className="boton"
                disabled={ocupadaId === solicitud.id}
                onClick={() => aprobar(solicitud)}
              >
                {ocupadaId === solicitud.id ? "Procesando…" : "Aprobar y publicar"}
              </button>{" "}
              <button
                type="button"
                className="borrar"
                disabled={ocupadaId === solicitud.id}
                onClick={() => rechazar(solicitud)}
              >
                Rechazar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
