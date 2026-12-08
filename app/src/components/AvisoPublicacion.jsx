import { EN_PUBLICACION } from "../api.js";

export default function AvisoPublicacion() {
  if (!EN_PUBLICACION) return null;

  return (
    <aside className="aviso-publicacion" role="note" aria-label="Versión publicada">
      <strong>Estás viendo la versión publicada.</strong> Aquí puedes explorar
      rutas, consultar el clima y buscar ubicaciones en OpenStreetMap. Ejecuta
      la aplicación en local para usar la API de emprendimientos y mensajes.
    </aside>
  );
}
