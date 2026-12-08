const destinosNominatim = {
    "Cerro Ñielol": {
        consulta: "Monumento Natural Cerro Ñielol, Temuco",
        centro: [-38.695, -72.552],
        radioKm: 8,
        alias: ["cerro nielol", "nielol"]
    },
    "Parque Nacional Huerquehue": { consulta: "Parque Nacional Huerquehue, Pucón" },
    "Parque Nacional Conguillío": {
        consulta: "Parque Nacional Conguillío, La Araucanía",
        centro: [-38.65, -71.65],
        radioKm: 25,
        alias: ["parque nacional conguillio", "conguillio"]
    },
    "Volcán Villarrica": { consulta: "Volcán Villarrica, Pucón" },
    "Nevados de Sollipulli": { consulta: "Nevados de Sollipulli, Melipeuco" }
};
const cacheDestinos = new Map();
let ultimaSolicitudNominatim = 0;

function normalizarNombre(texto = "") {
    return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("es-CL").replace(/[^a-z0-9]+/g, " ").trim();
}

function distanciaEntreKm(lat1, lon1, lat2, lon2) {
    const rad = (grados) => grados * Math.PI / 180;
    const dLat = rad(lat2 - lat1);
    const dLon = rad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function filtrarResultados(destino, lugares) {
    const regla = destinosNominatim[destino];
    const aliases = regla.alias || [normalizarNombre(destino)];
    const vistos = new Set();
    const nombresVistos = new Set();
    return lugares.filter((lugar) => {
        const lat = Number(lugar.lat);
        const lon = Number(lugar.lon);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) return false;
        if (regla.centro && distanciaEntreKm(lat, lon, regla.centro[0], regla.centro[1]) > regla.radioKm) return false;
        const id = lugar.osm_type && lugar.osm_id ? `${lugar.osm_type}/${lugar.osm_id}` : "";
        if (id && vistos.has(id)) return false;
        const nombre = normalizarNombre(lugar.name || lugar.display_name?.split(",")[0] || "");
        const direccion = normalizarNombre(lugar.display_name || "");
        const clase = normalizarNombre(lugar.class || "");
        const tipo = normalizarNombre(lugar.type || "");
        const tipoDireccion = normalizarNombre(lugar.addresstype || "");
        if (clase === "highway" || ["road", "house", "building", "postcode"].includes(tipoDireccion)
            || ["road", "residential", "tertiary", "service", "house", "building"].includes(tipo)) return false;
        if (!aliases.some((alias) => nombre.includes(alias) || direccion.includes(alias))) return false;
        if (nombresVistos.has(nombre)) return false;
        if (id) vistos.add(id);
        nombresVistos.add(nombre);
        return true;
    });
}

async function esperarTurnoNominatim() {
    const espera = Math.max(0, 1100 - (Date.now() - ultimaSolicitudNominatim));
    if (espera) await new Promise((resolver) => setTimeout(resolver, espera));
    ultimaSolicitudNominatim = Date.now();
}

function tarjetaLugar(lugar) {
    const article = document.createElement("article");
    article.className = "tarjeta tarjeta-osm";
    const body = document.createElement("div");
    body.className = "tarjeta-texto";
    const title = document.createElement("h3");
    title.textContent = lugar.name || lugar.display_name.split(",")[0];
    const description = document.createElement("p");
    description.textContent = lugar.display_name;
    const link = document.createElement("a");
    const lat = Number(lugar.lat);
    const lon = Number(lugar.lon);
    link.href = lugar.osm_type && lugar.osm_id
        ? `https://www.openstreetmap.org/${lugar.osm_type}/${lugar.osm_id}`
        : `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Ver en OpenStreetMap";
    body.append(title, description, link);
    article.append(body);
    return article;
}

document.addEventListener("DOMContentLoaded", () => {
    const selector = document.getElementById("destino-osm");
    const boton = document.getElementById("buscar-destino");
    const estado = document.getElementById("estado-destinos");
    const resultados = document.getElementById("resultados-destinos");
    const atribucion = document.getElementById("atribucion-osm");
    if (!selector || !boton || !estado || !resultados) return;

    selector.addEventListener("change", () => {
        estado.textContent = "";
        resultados.replaceChildren();
        if (atribucion) atribucion.hidden = true;
    });
    boton.addEventListener("click", async () => {
        const destino = selector.value;
        estado.classList.remove("error");
        estado.textContent = "Buscando lugares…";
        resultados.replaceChildren();
        if (atribucion) atribucion.hidden = true;
        boton.disabled = true;
        try {
            let lugares = cacheDestinos.get(destino);
            if (!lugares) {
                await esperarTurnoNominatim();
                const params = new URLSearchParams({
                    format: "jsonv2", countrycodes: "cl",
                    q: `${destinosNominatim[destino].consulta}, Chile`,
                    layer: "poi,natural,manmade", addressdetails: "1", limit: "10"
                });
                const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`);
                if (!response.ok) throw new Error(`Nominatim respondió ${response.status}`);
                const datos = await response.json();
                lugares = filtrarResultados(destino, Array.isArray(datos) ? datos : []);
                cacheDestinos.set(destino, lugares);
            }
            if (!lugares.length) {
                estado.textContent = `No se encontraron lugares para ${destino}.`;
                return;
            }
            estado.textContent = `${lugares.length} ${lugares.length === 1 ? "lugar encontrado" : "lugares encontrados"}.`;
            lugares.forEach((lugar) => resultados.append(tarjetaLugar(lugar)));
            if (atribucion) atribucion.hidden = false;
        } catch {
            estado.textContent = "No se pudieron cargar los lugares de OpenStreetMap. Revisa tu conexión e inténtalo de nuevo.";
            estado.classList.add("error");
        } finally {
            boton.disabled = false;
        }
    });
});
