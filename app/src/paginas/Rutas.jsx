import { useEffect, useState } from "react";
import { imagenRuta } from "../recursosVisuales.js";
import { obtenerRutas } from "../rutas.js";
import ListaUbicaciones from "../components/ListaUbicaciones.jsx";
import ClimaRuta from "../components/ClimaRuta.jsx";

const DIFICULTADES = ["todas", "baja", "media", "alta"];

function rutaParaTarjeta(ruta) {
  return {
    id: ruta.id,
    nombre: ruta.nombre,
    imagen: imagenRuta(ruta.imagen),
    descripcion: ruta.descripcion,
    alt: ruta.alt,
    tipo: ruta.dificultad,
    etiqueta: ruta.accesible ? "Accesible" : "No accesible",
    varianteEtiqueta: ruta.accesible ? "destacada" : "oferta",
    duracion: `${ruta.distanciaKm} km`,
  };
}

function EncabezadoRutas() {
  return (
    <header className="encabezado-pagina portada-interna">
      <span className="presentacion-lugar">La Araucanía, Chile</span>
      <h1>Rutas y senderos</h1>
      <p>Explora senderos según su dificultad y distancia. Consulta el clima antes de salir.</p>
    </header>
  );
}

export default function Rutas() {
  const [rutas, setRutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [dificultad, setDificultad] = useState("todas");

  useEffect(() => {
    async function cargarRutas() {
      try {
        setRutas(await obtenerRutas());
      } catch {
        setError(
          import.meta.env.PROD
            ? "Las rutas requieren la API propia, que no forma parte de esta publicación."
            : "No se pudieron cargar las rutas. ¿Está corriendo la API?",
        );
      } finally {
        setCargando(false);
      }
    }
    cargarRutas();
  }, []);

  const visibles =
    dificultad === "todas"
      ? rutas
      : rutas.filter((ruta) => ruta.dificultad === dificultad);

  if (cargando) {
    return (
      <section className="contenido">
        <EncabezadoRutas />
        <p className="lista estado" role="status">
          Cargando rutas…
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="contenido">
        <EncabezadoRutas />
        <h2>Clima actual en Temuco</h2>
        <ClimaRuta rutaId={1} nombre="Temuco" />
        <p className="lista estado error" role="alert">
          {error}
        </p>
      </section>
    );
  }

  return (
    <section className="contenido listado-rutas">
      <EncabezadoRutas />

      <div className="filtros filtros-rutas">
        <div className="filtros-grupo" role="group" aria-label="Filtrar por dificultad">
          {DIFICULTADES.map((opcion) => (
            <button
              key={opcion}
              type="button"
              className="filtro"
              aria-pressed={dificultad === opcion}
              onClick={() => setDificultad(opcion)}
            >
              {opcion}
            </button>
          ))}
        </div>
        <span className="rutas-contador" role="status">
          {visibles.length} {visibles.length === 1 ? "ruta" : "rutas"}
        </span>
      </div>

      <ListaUbicaciones
        ubicaciones={visibles.map(rutaParaTarjeta)}
        titulo="Rutas y senderos"
      />
    </section>
  );
}
