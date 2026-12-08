const URL_CLIMA = "https://api.open-meteo.com/v1/forecast";
const VIGENCIA_MS = 15 * 60_000;
const ESPERA_ERROR_MS = 60_000;
const etiquetasCielo = {
    0: "Despejado", 1: "Mayormente despejado", 2: "Parcialmente nublado", 3: "Nublado",
    45: "Niebla", 48: "Niebla", 51: "Llovizna", 53: "Llovizna", 55: "Llovizna",
    56: "Llovizna", 57: "Llovizna", 61: "Lluvia", 63: "Lluvia", 65: "Lluvia",
    66: "Lluvia", 67: "Lluvia", 71: "Nieve", 73: "Nieve", 75: "Nieve", 77: "Nieve",
    80: "Chubascos", 81: "Chubascos", 82: "Chubascos", 85: "Chubascos de nieve",
    86: "Chubascos de nieve", 95: "Tormenta eléctrica", 96: "Tormenta eléctrica", 99: "Tormenta eléctrica"
};
let consultaClima;
let validoHasta = 0;

function mostrarAviso(clima) {
    const { temperature_2m: temperatura, wind_speed_10m: viento, weather_code: codigo } = clima;
    if ([95, 96, 99].includes(codigo)) return "Tormenta eléctrica: suspende la salida y busca refugio.";
    if ([71, 73, 75, 77, 85, 86].includes(codigo)) return "Nieve en la ruta: revisa el estado del acceso y lleva calzado adecuado.";
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(codigo)) return "Lluvia o chubascos: lleva impermeable y evita los senderos resbaladizos.";
    if (viento > 40) return "Viento fuerte: evita los sectores expuestos.";
    if (temperatura < 8) return "Hace frío: lleva abrigo y capas de ropa.";
    if (temperatura >= 28) return "Hace calor: lleva agua y protector solar.";
    return "Revisa el pronóstico antes de salir.";
}

async function consultarClima(rutas) {
    const parametros = new URLSearchParams({
        latitude: rutas.map((ruta) => ruta.lat).join(","),
        longitude: rutas.map((ruta) => ruta.lon).join(","),
        current: "temperature_2m,wind_speed_10m,weather_code",
        timezone: "America/Santiago",
        forecast_days: "1"
    });
    const respuesta = await fetch(`${URL_CLIMA}?${parametros}`, { signal: AbortSignal.timeout(10_000) });
    if (!respuesta.ok) throw new Error(`Open-Meteo respondió ${respuesta.status}`);
    const datos = await respuesta.json();
    const lista = Array.isArray(datos) ? datos : [datos];
    return new Map(rutas.map((ruta, indice) => [ruta.id, lista[indice]?.current]));
}

function mostrarError(ruta) {
    const estado = ruta.elemento.querySelector(".clima-estado");
    if (estado) estado.textContent = "No se pudo cargar el clima.";
    ruta.elemento.querySelector(".clima")?.setAttribute("aria-busy", "false");
}

function mostrarClima(ruta, clima) {
    const contenedor = ruta.elemento.querySelector(".clima");
    const estado = ruta.elemento.querySelector(".clima-estado");
    if (!clima || !contenedor) { mostrarError(ruta); return; }
    const temperatura = ruta.elemento.querySelector(".clima-temperatura");
    const viento = ruta.elemento.querySelector(".clima-viento");
    const cielo = ruta.elemento.querySelector(".clima-cielo");
    const aviso = ruta.elemento.querySelector(".clima-aviso");
    if (temperatura) temperatura.textContent = `${clima.temperature_2m} °C`;
    if (viento) viento.textContent = `${clima.wind_speed_10m} km/h`;
    if (cielo) cielo.textContent = etiquetasCielo[clima.weather_code] || "Condición desconocida";
    if (aviso) { aviso.textContent = mostrarAviso(clima); aviso.hidden = false; }
    if (estado) estado.textContent = "Clima actualizado.";
    contenedor.setAttribute("aria-busy", "false");
}

document.addEventListener("DOMContentLoaded", async () => {
    const rutas = [...document.querySelectorAll(".tarjeta[data-id][data-lat][data-lon]")]
        .filter((elemento) => elemento.querySelector(".clima"))
        .map((elemento) => ({ id: Number(elemento.dataset.id), lat: elemento.dataset.lat, lon: elemento.dataset.lon, elemento }));
    if (!rutas.length) return;
    rutas.forEach(({ elemento }) => elemento.querySelector(".clima")?.setAttribute("aria-busy", "true"));
    try {
        if (!consultaClima || Date.now() >= validoHasta) {
            validoHasta = Date.now() + VIGENCIA_MS;
            consultaClima = consultarClima(rutas).catch((error) => {
                validoHasta = Date.now() + ESPERA_ERROR_MS;
                throw error;
            });
        }
        const resultados = await consultaClima;
        rutas.forEach((ruta) => mostrarClima(ruta, resultados.get(ruta.id)));
    } catch {
        rutas.forEach(mostrarError);
    }
});
