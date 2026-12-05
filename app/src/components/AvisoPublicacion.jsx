import { API_URL, EN_PUBLICACION } from "../api.js";

export default function AvisoPublicacion() {
  if (!EN_PUBLICACION || API_URL) return null;

  return (
    <aside className="aviso-publicacion" role="note" aria-label="Versión publicada">
      <strong>Estás viendo la versión publicada.</strong> Puedes consultar el catálogo y
      buscar ubicaciones en OpenStreetMap. El envío de mensajes y solicitudes aún
      no está disponible.
    </aside>
  );
}
