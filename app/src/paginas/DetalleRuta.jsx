import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { API_URL } from "../api.js";

export default function DetalleRuta() {
  const { id } = useParams();
  const [ruta, setRuta] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [noEncontrada, setNoEncontrada] = useState(false);

  useEffect(() => {
    let activo = true;

    async function cargarRuta() {
      try {
        setCargando(true);
        setError("");
        setNoEncontrada(false);

        const respuesta = await fetch(`${API_URL}/rutas/${id}`);
        if (respuesta.status === 404) {
          if (activo) setNoEncontrada(true);
          return;
        }
        if (!respuesta.ok) {
          throw new Error(`La API respondió ${respuesta.status}`);
        }

        const datos = await respuesta.json();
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
        <p className="detalle-aviso" role="status">
          Ruta no encontrada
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
          src={`/${String(ruta.imagen).replace(/^\//, "")}`}
          alt={ruta.alt}
        />
      </div>

      <h1 className="detalle-titulo">{ruta.nombre}</h1>

      <p className="detalle-descripcion">{ruta.descripcion}</p>

      <dl className="detalle-datos">
        <dt>Distancia</dt>
        <dd>{ruta.distanciaKm} km</dd>
        <dt>Dificultad</dt>
        <dd>{ruta.dificultad}</dd>
        <dt>Accesibilidad</dt>
        <dd>{ruta.accesible ? "Accesible" : "No accesible"}</dd>
        {ruta.duracion && (
          <><dt>Duración</dt><dd>{ruta.duracion}</dd></>
        )}
        {ruta.acceso && (
          <><dt>Condiciones de acceso</dt><dd>{ruta.acceso}</dd></>
        )}
      </dl>

      {ruta.seguridad && (
        <p className="aviso-seguridad"><strong>Seguridad:</strong> {ruta.seguridad}</p>
      )}

      {ruta.creditoImagen && (
        <p>
          <small>
            Foto de <a href={ruta.creditoImagen.fuente}>{ruta.creditoImagen.autor}</a>
            {" · "}<a href={ruta.creditoImagen.urlLicencia}>{ruta.creditoImagen.licencia}</a>
          </small>
        </p>
      )}

      <Link to="/rutas" className="boton">
        Volver a rutas
      </Link>
    </section>
  );
}