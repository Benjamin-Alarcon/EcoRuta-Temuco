import { API_URL, EN_PUBLICACION } from "./api.js";

export const ERROR_RUTAS_LOCAL =
  "No se pudieron cargar las rutas. Ejecuta npm run api desde la carpeta app/ y recarga la página.";

const rutasPublicadas = import.meta.env.RUTAS_PUBLICADAS;

export async function obtenerRutas() {
  if (EN_PUBLICACION) return rutasPublicadas;

  const respuesta = await fetch(`${API_URL}/rutas`);
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
  const datos = await respuesta.json();
  return Array.isArray(datos) ? datos : [];
}

export async function obtenerRuta(id) {
  if (EN_PUBLICACION) {
    return rutasPublicadas.find((ruta) => String(ruta.id) === id) ?? null;
  }

  const respuesta = await fetch(`${API_URL}/rutas/${id}`);
  if (respuesta.status === 404) return null;
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
  return respuesta.json();
}
