const URL_CLIMA = "https://api.open-meteo.com/v1/forecast";
const VIGENCIA_MS = 15 * 60_000;
const ESPERA_ERROR_MS = 60_000;

// IDs de app/db.json y coordenadas de las mismas rutas en html/rutas.html.
const coordenadas = new Map([
  [1, [-38.7236, -72.5883]],
  [2, [-39.1371, -71.6591]],
  [3, [-38.6551, -71.6847]],
  [4, [-39.4210, -71.9396]],
  [5, [-38.9833, -71.5167]],
  ["temuco", [-38.7359, -72.5904]],
]);

const estadosCielo = {
  0: "Despejado", 1: "Mayormente despejado", 2: "Parcialmente nublado", 3: "Cubierto",
  45: "Niebla", 48: "Niebla con escarcha",
  51: "Llovizna", 53: "Llovizna", 55: "Llovizna",
  56: "Llovizna helada", 57: "Llovizna helada",
  61: "Lluvia", 63: "Lluvia", 65: "Lluvia",
  66: "Lluvia helada", 67: "Lluvia helada",
  71: "Nieve", 73: "Nieve", 75: "Nieve", 77: "Granos de nieve",
  80: "Chubascos", 81: "Chubascos", 82: "Chubascos",
  85: "Chubascos de nieve", 86: "Chubascos de nieve",
  95: "Tormenta eléctrica", 96: "Tormenta con granizo", 99: "Tormenta con granizo",
};

let consulta;
let validoHasta = 0;

export function describirCielo(codigo) {
  return estadosCielo[codigo] ?? "Condición desconocida";
}

export function mostrarAviso(clima) {
  const { temperature_2m: temperatura, wind_speed_10m: viento, weather_code: codigo } = clima;

  if ([95, 96, 99].includes(codigo)) {
    return "Tormenta eléctrica: suspende la salida y busca refugio.";
  } else if ([71, 73, 75, 77, 85, 86].includes(codigo)) {
    return "Nieve en la ruta: revisa el estado del acceso y lleva calzado adecuado.";
  } else if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(codigo)) {
    return "Lluvia o chubascos: lleva impermeable y evita los senderos resbaladizos.";
  } else if (viento > 40) {
    return "Viento fuerte: evita los sectores expuestos.";
  } else if (temperatura < 8) {
    return "Hace frío: lleva abrigo y capas de ropa.";
  } else if (temperatura >= 28) {
    return "Hace calor: lleva agua y protector solar.";
  }

  return "Revisa el pronóstico antes de salir.";
}

async function consultarClima() {
  const puntos = [...coordenadas.values()];
  const parametros = new URLSearchParams({
    latitude: puntos.map(([latitud]) => latitud).join(","),
    longitude: puntos.map(([, longitud]) => longitud).join(","),
    current: "temperature_2m,wind_speed_10m,weather_code",
    timezone: "America/Santiago",
    forecast_days: "1",
  });

  const respuesta = await fetch(URL_CLIMA + "?" + parametros, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!respuesta.ok) throw new Error("Open-Meteo respondió " + respuesta.status);

  const datos = await respuesta.json();
  if (!Array.isArray(datos)) return new Map();

  return new Map([...coordenadas.keys()].map((id, indice) => [id, datos[indice]?.current]));
}

export async function cargarClima(rutaId) {
  if (!coordenadas.has(rutaId)) return null;

  if (!consulta || Date.now() >= validoHasta) {
    validoHasta = Date.now() + VIGENCIA_MS;
    consulta = consultarClima().catch((error) => {
      validoHasta = Date.now() + ESPERA_ERROR_MS;
      throw error;
    });
  }

  const clima = (await consulta).get(rutaId);
  if (!clima || ![clima.temperature_2m, clima.wind_speed_10m, clima.weather_code].every(Number.isFinite)) {
    return null;
  }
  return clima;
}

export function cargarClimaTemuco() {
  return cargarClima("temuco");
}
