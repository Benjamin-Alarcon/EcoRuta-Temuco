const imagenes = import.meta.glob("../../recursos/ecoruta/imagenes/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

export function fotoMaqueta(nombre) {
  return imagenes["../../recursos/ecoruta/imagenes/" + nombre + ".webp"];
}

export function imagenRuta(ruta) {
  const path = String(ruta).replace(/^\/+/, "");
  const catalogo = /^img\/([\w-]+)\.(?:jpg|webp)$/i.exec(path);
  return (catalogo && fotoMaqueta(catalogo[1])) || import.meta.env.BASE_URL + path;
}
