import { useEffect, useState } from "react";
import { Link } from "react-router";
import { fotoMaqueta, imagenRuta } from "../recursosVisuales.js";
import { obtenerRutas } from "../rutas.js";
import ListaUbicaciones from "../components/ListaUbicaciones.jsx";
import TarjetaBienvenida from "../components/TarjetaBienvenida.jsx";
import ClimaRuta from "../components/ClimaRuta.jsx";

const fotosDestacadas = {
  1: ["inicio-cerro-nielol", "Mirador del Cerro Ñielol con vista a Temuco"],
  2: ["inicio-huerquehue", "Laguna rodeada de bosque en Huerquehue"],
  3: ["inicio-conguillio", "Volcán Llaima y bosque otoñal en Conguillío"],
};

function rutaParaTarjeta(ruta) {
  const foto = fotosDestacadas[ruta.id];
  return {
    id: ruta.id,
    nombre: ruta.nombre,
    imagen: foto ? fotoMaqueta(foto[0]) : imagenRuta(ruta.imagen),
    alt: foto?.[1] ?? ruta.alt,
    tipo: ruta.dificultad,
    etiqueta: ruta.accesible ? "Accesible" : "No accesible",
    varianteEtiqueta: ruta.accesible ? "destacada" : "oferta",
    duracion: `${ruta.distanciaKm} km`,
  };
}

export default function Inicio() {
  const [rutas, setRutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <div className="contenido">
      <TarjetaBienvenida />

      {cargando ? (
        <p className="lista estado" role="status">
          Cargando rutas…
        </p>
      ) : error ? (
        <>
          <h2>Clima actual en Temuco</h2>
          <ClimaRuta rutaId={1} nombre="Temuco" />
          <p className="lista estado error" role="alert">
            {error}
          </p>
        </>
      ) : (
        <section className="destacados" aria-labelledby="titulo-destacados">
          <div className="destacados-cabecera">
            <h2 id="titulo-destacados">Lugares destacados</h2>
            <Link to="/rutas">Ver todas las rutas</Link>
          </div>
          <ListaUbicaciones
            ubicaciones={rutas.slice(0, 3).map(rutaParaTarjeta)}
            ariaLabelledBy="titulo-destacados"
            nivel={3}
          />
        </section>
      )}
    </div>
  );
}
