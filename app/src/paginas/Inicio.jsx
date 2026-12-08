import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../api.js";
import ListaUbicaciones from "../components/ListaUbicaciones.jsx";
import TarjetaBienvenida from "../components/TarjetaBienvenida.jsx";
import ClimaRuta from "../components/ClimaRuta.jsx";

function rutaParaTarjeta(ruta) {
  return {
    id: ruta.id,
    nombre: ruta.nombre,
    imagen: `/${String(ruta.imagen).replace(/^\//, "")}`,
    alt: ruta.alt,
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
        const respuesta = await fetch(`${API_URL}/rutas`);
        if (!respuesta.ok) {
          throw new Error(`La API respondió ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        setRutas(Array.isArray(datos) ? datos : []);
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
        <>
          <h2 id="titulo-destacados">Lugares destacados</h2>
          <ListaUbicaciones
            ubicaciones={rutas.slice(0, 3).map(rutaParaTarjeta)}
            ariaLabelledBy="titulo-destacados"
            nivel={3}
          />
          <Link to="/rutas" className="boton">
            Ver todas las rutas
          </Link>
        </>
      )}
    </div>
  );
}
