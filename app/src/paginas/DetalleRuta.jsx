import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { obtenerRuta } from "../rutas.js";
import ClimaRuta from "../components/ClimaRuta.jsx";

const fotosMaqueta = new Set([
  "img/cerro-nielol-detalles.jpg",
  "img/parque-nacional-huerquehue-detalles.jpg",
  "img/conguillio-detalles.jpg",
  "img/volcan-villarrica-detalles.jpg",
  "img/nevado-de-sollipulli-detalles.jpg",
]);

export default function DetalleRuta() {
  const { id } = useParams();
  const [consulta, setConsulta] = useState(null);

  useEffect(() => {
    let vigente = true;

    obtenerRuta(id).then(
      (ruta) => {
        if (vigente) setConsulta({ id, ruta, error: false });
      },
      () => {
        if (vigente) setConsulta({ id, ruta: null, error: true });
      },
    );

    return () => {
      vigente = false;
    };
  }, [id]);

  if (consulta?.id !== id) {
    return (
      <section className="vista" aria-labelledby="titulo-detalle">
        <header className="titulo-vista"><h1 id="titulo-detalle">Detalle de la ruta</h1></header>
        <p className="panel estado" role="status">Cargando ruta…</p>
      </section>
    );
  }

  const { ruta, error } = consulta;
  if (!ruta) {
    return (
      <section className="vista" aria-labelledby="titulo-detalle">
        <header className="titulo-vista">
          <h1 id="titulo-detalle">{error ? "Detalle de la ruta" : "Ruta no encontrada"}</h1>
        </header>
        <div className="panel detalle">
          {error && (
            <p className="estado error" role="alert">
              No se pudo cargar la ruta. ¿Está corriendo la API?
            </p>
          )}
          <Link to="/rutas" className="volver">← Volver a rutas</Link>
        </div>
      </section>
    );
  }

  const archivo = String(ruta.imagenUbicacion ?? ruta.imagen).replace(/^\/+/, "");
  const imagen = import.meta.env.BASE_URL + (fotosMaqueta.has(archivo)
    ? archivo.replace(/^img\//, "img/maqueta/").replace(/\.jpg$/, ".webp")
    : archivo);
  const distancia = ruta.distanciaKm.toLocaleString("es-CL") + " km";
  const ubicacion = encodeURIComponent(`${ruta.nombre}, La Araucanía, Chile`);

  return (
    <section className="vista" id={`vista-ruta-${ruta.id}`} aria-labelledby="titulo-detalle">
      <header className="titulo-vista">
        <h1 id="titulo-detalle">{ruta.nombre}</h1>
        <p>{distancia} · Dificultad {ruta.dificultad}</p>
      </header>

      <article className="panel detalle">
        <Link to="/rutas" className="volver">← Volver a rutas</Link>
        <img src={imagen} alt={ruta.altUbicacion ?? ruta.alt} loading="lazy" />
        <p>{ruta.descripcion}</p>
        <dl className="ficha">
          <div><dt>Distancia</dt><dd>{distancia}</dd></div>
          <div><dt>Dificultad</dt><dd>{ruta.dificultad}</dd></div>
          <div><dt>Accesibilidad</dt><dd>{ruta.accesible ? "Accesible" : "No accesible"}</dd></div>
        </dl>
      </article>

      <div className="detalle-plan detalle-servicios">
        <ClimaRuta key={ruta.id} rutaId={ruta.id} nombre={ruta.nombre} />
        <section className="panel detalle-visitas">
          <h2>Visitas guiadas</h2>
          <p>
            <strong>Disponibilidad por confirmar.</strong> Consulta con la
            administración del lugar antes de planificar tu visita.
          </p>
        </section>
      </div>

      <section className="panel detalle-ubicacion detalle-servicios">
        <h2>Ubicación</h2>
        <p>Busca {ruta.nombre} en Google Maps.</p>
        <a className="boton" href={"https://www.google.com/maps/search/?api=1&query=" + ubicacion}>
          Abrir en Google Maps
        </a>
      </section>
    </section>
  );
}
