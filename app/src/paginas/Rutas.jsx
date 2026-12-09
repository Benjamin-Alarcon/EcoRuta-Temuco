import { useEffect, useState } from "react";
import { obtenerRutas } from "../rutas.js";
import ListaUbicaciones from "../components/ListaUbicaciones.jsx";
import ClimaRuta from "../components/ClimaRuta.jsx";

const DIFICULTADES = [
  ["todas", "Todas"],
  ["baja", "Baja"],
  ["media", "Media"],
  ["alta", "Alta"],
];

const fotoPortada = import.meta.env.BASE_URL + "img/maqueta/portada-rutas.webp";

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

  return (
    <section className="vista" id="vista-rutas" aria-labelledby="titulo-rutas">
      <header className="con-foto titulo-vista">
        <img
          className="foto-encabezado"
          src={fotoPortada}
          style={{ objectPosition: "50% 54%" }}
          alt=""
        />
        <h1 id="titulo-rutas">Rutas y senderos</h1>
        <p>Encuentra un recorrido según la distancia y la dificultad.</p>
      </header>

      {cargando && <p className="panel estado" role="status">Cargando rutas…</p>}
      {error && (
        <div className="panel">
          <p className="estado error" role="alert">{error}</p>
          <ClimaRuta rutaId={1} nombre="Temuco" titulo="Clima actual en Temuco" />
        </div>
      )}

      {!cargando && !error && (
        <>
          <div className="panel barra-filtros">
            <div className="grupo-filtros" role="group" aria-label="Filtrar por dificultad">
              {DIFICULTADES.map(([valor, texto]) => (
                <button
                  key={valor}
                  type="button"
                  aria-pressed={dificultad === valor}
                  onClick={() => setDificultad(valor)}
                >
                  {texto}
                </button>
              ))}
            </div>
            <p id="cuenta-rutas" role="status">
              {visibles.length} {visibles.length === 1 ? "ruta" : "rutas"}
            </p>
          </div>
          <ListaUbicaciones ubicaciones={visibles} />
        </>
      )}
    </section>
  );
}
