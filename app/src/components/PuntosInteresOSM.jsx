import { useEffect, useState } from "react";

const NOMINATIM_URL = (
  import.meta.env.VITE_NOMINATIM_URL || "https://nominatim.openstreetmap.org"
).replace(/\/$/, "");
const DESTINOS = [
  "Cerro Ñielol",
  "Parque Nacional Huerquehue",
  "Parque Nacional Conguillío",
  "Volcán Villarrica",
  "Nevados de Sollipulli",
];
const CONSULTAS_DESTINO = {
  "Cerro Ñielol": "Monumento Natural Cerro Ñielol, Temuco",
  "Parque Nacional Huerquehue": "Parque Nacional Huerquehue, Pucón",
  "Parque Nacional Conguillío": "Parque Nacional Conguillío, La Araucanía",
  "Volcán Villarrica": "Volcán Villarrica, Pucón",
  "Nevados de Sollipulli": "Nevados de Sollipulli, Melipeuco",
};
const REGLAS_RELEVANCIA = {
  "Cerro Ñielol": {
    centro: [-38.695, -72.552],
    radioKm: 8,
    alias: ["cerro nielol", "nielol"],
  },
  "Parque Nacional Conguillío": {
    centro: [-38.65, -71.65],
    radioKm: 25,
    alias: ["parque nacional conguillio", "conguillio"],
  },
};
const cacheLugares = new Map();
let ultimaSolicitud = 0;

function esperarIntervalo(minimoMs) {
  const ahora = Date.now();
  const espera = Math.max(0, minimoMs - (ahora - ultimaSolicitud));
  return new Promise((resolve) => setTimeout(resolve, espera));
}

async function buscarDestino(destino, signal) {
  if (cacheLugares.has(destino)) return cacheLugares.get(destino);

  await esperarIntervalo(1100);
  if (signal.aborted) throw new DOMException("Búsqueda cancelada", "AbortError");
  ultimaSolicitud = Date.now();

  const parametros = new URLSearchParams({
    format: "jsonv2",
    countrycodes: "cl",
    q: `${CONSULTAS_DESTINO[destino] || destino}, Chile`,
    layer: "poi,natural,manmade",
    addressdetails: "1",
    limit: "10",
  });
  const respuesta = await fetch(`${NOMINATIM_URL}/search?${parametros}`, { signal });
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);

  const datos = await respuesta.json();
  const lugares = filtrarLugaresRelevantes(destino, Array.isArray(datos) ? datos : []);
  cacheLugares.set(destino, lugares);
  return lugares;
}

function normalizar(texto = "") {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es-CL")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function distanciaKm(lat1, lon1, lat2, lon2) {
  const rad = (grados) => (grados * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function filtrarLugaresRelevantes(destino, lugares) {
  const regla = REGLAS_RELEVANCIA[destino];
  const destinoNormalizado = normalizar(destino);
  const vistos = new Set();
  const coordenadasVistas = [];

  return lugares.filter((lugar) => {
    const lat = Number(lugar.lat);
    const lon = Number(lugar.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return false;

    // Regla espacial amplia y específica por destino: 8 km cubren el cerro y sus accesos;
    // 25 km permiten variantes del parque y senderos del macizo, pero excluyen Angol/Lautaro.
    if (regla && distanciaKm(lat, lon, regla.centro[0], regla.centro[1]) > regla.radioKm) {
      return false;
    }

    // Nominatim puede devolver distintas geometrías del mismo sitio; elimina IDs OSM repetidos.
    const idOsm = lugar.osm_type && lugar.osm_id ? `${lugar.osm_type}/${lugar.osm_id}` : "";
    if (idOsm && vistos.has(idOsm)) return false;

    const nombre = normalizar(lugar.name || lugar.display_name?.split(",")[0] || "");
    const direccion = normalizar(lugar.display_name || "");
    const clase = normalizar(lugar.class || "");
    const tipo = normalizar(lugar.type || "");
    const tipoDireccion = normalizar(lugar.addresstype || "");

    // Descarta calles, direcciones y casas aunque su rótulo contenga el nombre del destino.
    if (clase === "highway" || ["road", "house", "building", "postcode"].includes(tipoDireccion)
      || ["road", "residential", "tertiary", "service", "house", "building"].includes(tipo)) {
      return false;
    }
    const alias = regla?.alias || [destinoNormalizado];
    const coincideDestino = alias.some((termino) =>
      nombre.includes(termino) || direccion.includes(termino));
    // Exige coincidencia textual incluso dentro de la geocerca; reduce falsos positivos locales.
    if (!coincideDestino) return false;
    // Nominatim puede repetir el mismo rótulo en distintas direcciones; muestra una sola tarjeta.
    if (coordenadasVistas.some((anterior) => anterior.nombre === nombre)) return false;

    if (idOsm) vistos.add(idOsm);
    coordenadasVistas.push({ nombre });
    return true;
  });
}

/**
 * Casos verificables (lat/lon aproximadas):
 * - Cerro Ñielol: -38.70/-72.55 conserva variantes cercanas; Galvarino se descarta (>8 km).
 * - Conguillío: -38.65/-71.65 conserva variantes del macizo; Angol y Lautaro (>25 km) se descartan.
 * - Mismo osm_type/osm_id se muestra una sola vez; igual nombre a <75 m también se deduplica.
 * - [] se mantiene [] para que el componente anuncie «No se encontraron lugares».
 */

export default function PuntosInteresOSM() {
  const [destino, setDestino] = useState(DESTINOS[0]);
  const [busqueda, setBusqueda] = useState(null);
  const [lugares, setLugares] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [destinoMostrado, setDestinoMostrado] = useState("");

  useEffect(() => {
    if (!busqueda) return undefined;

    const controlador = new AbortController();
    let activo = true;

    buscarDestino(busqueda.destino, controlador.signal)
      .then((datos) => {
        if (activo) setLugares(datos);
      })
      .catch((fallo) => {
        if (activo && fallo.name !== "AbortError") {
          setError("No se pudieron cargar los lugares de OpenStreetMap.");
        }
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
      controlador.abort();
    };
  }, [busqueda]);

  function cambiarDestino(evento) {
    setDestino(evento.target.value);
    setBusqueda(null);
    setDestinoMostrado("");
    setLugares([]);
    setError("");
    setCargando(false);
  }

  return (
    <section aria-labelledby="titulo-osm">
      <h2 id="titulo-osm">Lugares en OpenStreetMap</h2>
      <div className="busqueda-destino">
        <label htmlFor="destino-osm">Elige un destino público de EcoRuta</label>
        <select id="destino-osm" value={destino} onChange={cambiarDestino}>
          {DESTINOS.map((opcion) => (
            <option key={opcion} value={opcion}>{opcion}</option>
          ))}
        </select>
        <button
          className="boton"
          type="button"
          onClick={() => {
            setError("");
            setLugares([]);
            setDestinoMostrado(destino);
            setCargando(true);
            setBusqueda({ destino, id: Date.now() });
          }}
          disabled={cargando}
        >
          Buscar ubicación
        </button>
      </div>

      {cargando && (
        <p className="lista estado" role="status">Buscando lugares…</p>
      )}
      {error && <p className="lista estado error" role="alert">{error}</p>}
      {!cargando && !error && destinoMostrado && lugares.length === 0 && (
        <p className="sin-resultados" role="status">No se encontraron lugares para {destinoMostrado}.</p>
      )}
      {!cargando && !error && lugares.length > 0 && (
        <>
          <div className="puntos-osm">
            {lugares.map((lugar) => {
              const lat = Number(lugar.lat);
              const lon = Number(lugar.lon);
              const enlace = lugar.osm_type && lugar.osm_id
                ? `https://www.openstreetmap.org/${lugar.osm_type}/${lugar.osm_id}`
                : `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`;
              return (
                <article className="tarjeta tarjeta-osm" key={`${lugar.osm_type}-${lugar.osm_id}`}>
                  <div className="tarjeta-texto">
                    <h3>{lugar.name || lugar.display_name?.split(",")[0]}</h3>
                    <p>{lugar.display_name}</p>
                    <a href={enlace} target="_blank" rel="noreferrer">Ver en OpenStreetMap</a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="puntos-osm-atribucion">
            Datos ©{" "}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
              OpenStreetMap contributors
            </a>
            , disponibles bajo licencia ODbL.
          </p>
        </>
      )}
    </section>
  );
}
