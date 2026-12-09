const NOMINATIM_URL = (
  import.meta.env.VITE_NOMINATIM_URL || "https://nominatim.openstreetmap.org"
).replace(/\/$/, "");
export const DESTINOS = [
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
const VIGENCIA_CERRO_NIELOL = 7 * 24 * 60 * 60_000;
const CLAVE_CERRO_NIELOL = "ecoruta:nominatim:cerro-nielol:" + NOMINATIM_URL;
let ultimaSolicitud = 0;
let cola = Promise.resolve();

function leerCerroNielol() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_CERRO_NIELOL));
    if (guardado?.vence > Date.now() && Array.isArray(guardado.lugares)) {
      return guardado.lugares;
    }
  } catch {
    // La consulta sigue disponible si el almacenamiento del navegador está bloqueado.
  }
}

function guardarCerroNielol(lugares) {
  try {
    localStorage.setItem(CLAVE_CERRO_NIELOL, JSON.stringify({
      vence: Date.now() + VIGENCIA_CERRO_NIELOL,
      lugares,
    }));
  } catch {
    // La caché de la página sigue disponible.
  }
}

async function consultarDestino(destino) {
  const espera = Math.max(0, 1100 - (Date.now() - ultimaSolicitud));
  if (espera > 0) await new Promise((resolve) => setTimeout(resolve, espera));
  ultimaSolicitud = Date.now();

  const parametros = new URLSearchParams({
    format: "jsonv2",
    countrycodes: "cl",
    q: (CONSULTAS_DESTINO[destino] || destino) + ", Chile",
    layer: "poi,natural,manmade",
    addressdetails: "1",
    limit: "10",
  });
  const respuesta = await fetch(NOMINATIM_URL + "/search?" + parametros, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!respuesta.ok) throw new Error("La API respondió " + respuesta.status);

  const datos = await respuesta.json();
  const lugares = filtrarLugaresRelevantes(destino, Array.isArray(datos) ? datos : []);
  if (destino === "Cerro Ñielol" && lugares.length > 0) guardarCerroNielol(lugares);
  return lugares;
}

export function buscarDestino(destino) {
  if (!cacheLugares.has(destino)) {
    const guardado = destino === "Cerro Ñielol" ? leerCerroNielol() : undefined;
    if (guardado) {
      cacheLugares.set(destino, Promise.resolve(guardado));
    } else {
      const consulta = cola.then(() => consultarDestino(destino));
      cola = consulta.catch(() => {
        cacheLugares.delete(destino);
      });
      cacheLugares.set(destino, consulta);
    }
  }
  return cacheLugares.get(destino);
}

export function nombreLugar(lugar) {
  return lugar.name || lugar.display_name?.split(",")[0];
}

export function enlaceLugar(lugar) {
  const lat = Number(lugar.lat);
  const lon = Number(lugar.lon);
  const mapa = "https://www.openstreetmap.org/";
  return lugar.osm_type && lugar.osm_id
    ? mapa + lugar.osm_type + "/" + lugar.osm_id
    : mapa + "?mlat=" + lat + "&mlon=" + lon + "#map=15/" + lat + "/" + lon;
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
