import { useEffect, useState } from "react";
import { Link } from "react-router";
import { obtenerRutas } from "../rutas.js";
import ListaUbicaciones from "../components/ListaUbicaciones.jsx";
import TarjetaBienvenida from "../components/TarjetaBienvenida.jsx";
import ClimaRuta from "../components/ClimaRuta.jsx";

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

  const destacadas = rutas.slice(0, 3);

  return (
    <div className="vista" id="vista-inicio" aria-labelledby="titulo-inicio">
      <TarjetaBienvenida />

      <section className="destacados" aria-labelledby="titulo-destacados">
        <div className="destacados-cabecera">
          <h2 id="titulo-destacados">Lugares destacados</h2>
          <Link to="/rutas" className="ver-rutas">Ver todas las rutas</Link>
        </div>
        {cargando && <p className="estado" role="status">Cargando rutas…</p>}
        {error && <p className="estado error" role="alert">{error}</p>}
        {!cargando && !error && (
          <ListaUbicaciones ubicaciones={destacadas} destacadas />
        )}
      </section>

      {error && (
        <section className="panel clima-inicio" aria-labelledby="titulo-clima-inicio">
          <h2 id="titulo-clima-inicio">Clima actual en Temuco</h2>
          <ClimaRuta rutaId={1} nombre="Temuco" nivel={3} />
        </section>
      )}

      {destacadas.length > 0 && (
        <section className="panel clima-inicio" aria-labelledby="titulo-clima-inicio">
          <h2 id="titulo-clima-inicio">Clima en las rutas destacadas</h2>
          <div className="clima-inicio-rejilla">
            {destacadas.map((ruta) => (
              <ClimaRuta
                key={ruta.id}
                rutaId={ruta.id}
                nombre={ruta.nombre}
                titulo={ruta.nombre}
                resumen
                nivel={3}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
