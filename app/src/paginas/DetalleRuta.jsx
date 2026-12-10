import { imagenRuta } from "../recursosVisuales.js";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { obtenerRuta } from "../rutas.js";
import ClimaRuta from "../components/ClimaRuta.jsx";

export default function DetalleRuta() {
  const { id } = useParams();
  const [ruta, setRuta] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [noEncontrada, setNoEncontrada] = useState(false);
  const tituloNoEncontradaRef = useRef(null);

useEffect(() => {
  if (!cargando && (noEncontrada || !ruta)) {
    tituloNoEncontradaRef.current?.focus();
  }
}, [cargando, noEncontrada, ruta]);

  useEffect(() => {
    let activo = true;

    async function cargarRuta() {
      try {
        setCargando(true);
        setError("");
        setNoEncontrada(false);

        const datos = await obtenerRuta(id);
        if (!datos) {
          if (activo) setNoEncontrada(true);
          return;
        }
        if (activo) setRuta(datos);
      } catch {
        if (activo) {
          setError("No se pudo cargar la ruta. ¿Está corriendo la API?");
        }
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargarRuta();
    return () => {
      activo = false;
    };
  }, [id]);

  if (cargando) {
    return (
      <p className="detalle-aviso" role="status">
        Cargando ruta…
      </p>
    );
  }

  if (error) {
    return (
      <section className="contenido">
        <h1>Detalle de ruta</h1>
        <p className="detalle-aviso estado error" role="alert">
          {error}
        </p>
        <Link to="/rutas" className="boton">
          Volver a rutas
        </Link>
      </section>
    );
  }

if (noEncontrada || !ruta) {
  return (
    <section className="contenido">
      <h1 ref={tituloNoEncontradaRef} tabIndex={-1}>
        Ruta no encontrada
      </h1>
      <p className="detalle-aviso" role="status">
        La ruta solicitada no existe o ya no está disponible.
      </p>
      <Link to="/rutas" className="boton">
        Volver a rutas
      </Link>
    </section>
  );
}

return (
    <section className="contenido detalle-ruta">
      <nav className="detalle-navegacion">
        <Link to="/rutas" className="boton-volver">
          ← Volver a rutas
        </Link>
      </nav>

      <div className="detalle-imagen-destacada">
        <img
          src={imagenRuta(ruta.imagen)}
          alt={ruta.alt}
        />
      </div>

      <section className="detalle-datos detalle-resumen">
        <h1 className="detalle-titulo">{ruta.nombre}</h1>
        <p className="detalle-descripcion">{ruta.descripcion}</p>

        <dl className="detalle-ficha">
          <div>
            <dt>Distancia</dt>
            <dd>{ruta.distanciaKm} km</dd>
          </div>
          <div>
            <dt>Dificultad</dt>
            <dd>{ruta.dificultad}</dd>
          </div>
          <div>
            <dt>Accesibilidad</dt>
            <dd>{ruta.accesible ? "Accesible" : "No accesible"}</dd>
          </div>
        </dl>
      </section>

      <div className="detalle-plan">
        <ClimaRuta key={ruta.id} rutaId={ruta.id} nombre={ruta.nombre} />

        <section className="detalle-datos detalle-visitas">
          <h2>Visitas guiadas</h2>
          <p>
            <strong>Disponibilidad por confirmar.</strong> Consulta con la
            administración del lugar antes de planificar tu visita.
          </p>
        </section>
      </div>

      <section className="detalle-datos detalle-ubicacion">
        <img
        src={imagenRuta(ruta.imagenUbicacion ?? ruta.imagen)}
        alt={ruta.altUbicacion ?? ""}
        loading="lazy"
        />

      <div>
        <h2>Ubicación</h2>
        <p>Busca {ruta.nombre} en Google Maps.</p>

        <a
          className="boton"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${ruta.nombre}, La Araucanía, Chile`
          )}`}
          >
          Abrir en Google Maps
        </a>
        </div>
      </section>

      <Link to="/rutas" className="boton">
        Volver a rutas
      </Link>
    </section>
  );
}
