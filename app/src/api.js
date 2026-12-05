export const EN_PUBLICACION = import.meta.env.PROD;

export const API_URL = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "")
  || (EN_PUBLICACION ? "" : "http://localhost:3001");

export async function cargarCatalogo(recurso, id) {
  if (!API_URL) {
    const registros = import.meta.env.CATALOGO_PUBLICO[recurso];
    return id === undefined
      ? registros
      : registros.find((registro) => String(registro.id) === id) ?? null;
  }

  const ruta = id === undefined ? recurso : `${recurso}/${encodeURIComponent(id)}`;
  const respuesta = await fetch(`${API_URL}/${ruta}`);
  if (id !== undefined && respuesta.status === 404) return null;
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
  return respuesta.json();
}

export function imagenRuta(ruta) {
  return `${import.meta.env.BASE_URL}${String(ruta.imagen).replace(/^\//, "")}`;
}
