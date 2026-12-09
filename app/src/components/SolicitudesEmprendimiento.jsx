import { useEffect, useState } from "react";
import { API_URL } from "../api.js";

function crearSolicitudKey() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function SolicitudesEmprendimiento({ onAprobada }) {
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [ocupadaId, setOcupadaId] = useState(null);
  const [errorCarga, setErrorCarga] = useState("");
  const [errorAccion, setErrorAccion] = useState("");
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
        if (activo) {
          setErrorCarga("No se pudieron cargar las solicitudes. ¿Está corriendo la API?");
        }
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
    setErrorAccion("");
    setMensaje("");
    setOcupadaId(solicitud.id);

    try {
      let { solicitudKey } = solicitud;
      if (!solicitudKey) {
        solicitudKey = crearSolicitudKey();
        const actualizacion = await fetch(
          `${API_URL}/solicitudesEmprendimiento/${solicitud.id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ solicitudKey }),
          },
        );
        if (!actualizacion.ok) {
          throw new Error(`La API respondió ${actualizacion.status} al guardar la clave`);
        }
        setSolicitudes((actuales) => actuales.map((item) => (
          item.id === solicitud.id ? { ...item, solicitudKey } : item
        )));
      }

      const consulta = await fetch(
        `${API_URL}/emprendimientos?solicitudKey=${encodeURIComponent(solicitudKey)}`,
      );
      if (!consulta.ok) {
        throw new Error(`La API respondió ${consulta.status} al comprobar la publicación`);
      }
      const publicaciones = await consulta.json();
      const yaPublicado = Array.isArray(publicaciones)
        && publicaciones.some((emprendimiento) => (
          emprendimiento.solicitudKey === solicitudKey
        ));

      if (!yaPublicado) {
        const publicacion = await fetch(`${API_URL}/emprendimientos`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: solicitud.nombre,
            correo: solicitud.correo,
            descripcion: solicitud.descripcion,
            numero: solicitud.numero,
            solicitudKey,
          }),
        });
        if (publicacion.status !== 201) {
          throw new Error(`La API respondió ${publicacion.status} al publicar`);
        }
      }

      const borrado = await fetch(
        `${API_URL}/solicitudesEmprendimiento/${solicitud.id}`,
        { method: "DELETE" },
      );
      if (!borrado.ok) throw new Error(`La API respondió ${borrado.status} al retirar la solicitud`);

      setSolicitudes((actuales) => actuales.filter((item) => item.id !== solicitud.id));
      setMensaje(`"${solicitud.nombre}" se publicó correctamente.`);
      if (typeof onAprobada === "function") onAprobada();
      window.dispatchEvent(new Event("ecoruta:emprendimientos-actualizados"));
    } catch {
      setErrorAccion(
        `No se pudo completar la aprobación de "${solicitud.nombre}". Puedes reintentar; el sistema comprobará si ya se publicó.`,
      );
    } finally {
      setOcupadaId(null);
    }
  }

  async function rechazar(solicitud) {
    setErrorAccion("");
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
      setErrorAccion(`No se pudo eliminar la solicitud de "${solicitud.nombre}".`);
    } finally {
      setOcupadaId(null);
    }
  }

  return (
    <section className="panel admin-registros gestion-emprendimientos" aria-labelledby="titulo-solicitudes">
      <h2 id="titulo-solicitudes">Solicitudes de emprendimientos</h2>

      {cargando && <p className="estado" role="status">Cargando solicitudes…</p>}
      {errorCarga && <p className="estado error" role="alert">{errorCarga}</p>}
      {errorAccion && <p className="estado error" role="alert">{errorAccion}</p>}
      {mensaje && <p className="estado" role="status">{mensaje}</p>}

      {!cargando && !errorCarga && solicitudes.length === 0 && (
        <p>No hay solicitudes pendientes.</p>
      )}

      {!cargando && !errorCarga && solicitudes.length > 0 && (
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
