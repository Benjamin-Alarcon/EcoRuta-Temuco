import { Link } from "react-router";
import ClimaRuta from "./ClimaRuta.jsx";

const fotosDestacadas = new Map([
  ["img/cerro-nielol.jpg", "destacado-1.webp"],
  ["img/llaima-volcano-642125.webp", "destacado-2.webp"],
  ["img/familia-camping.jpg", "destacado-3.webp"],
]);

export default function TarjetaUbicacion({ ruta, destacada = false }) {
  const archivo = String(ruta.imagen).replace(/^\/+/, "");
  const fotoDestacada = destacada ? fotosDestacadas.get(archivo) : undefined;
  const imagen = import.meta.env.BASE_URL + (fotoDestacada ? "img/maqueta/" + fotoDestacada : archivo);
  const distancia = ruta.distanciaKm.toLocaleString("es-CL") + " km";
  const detalle = `/rutas/${ruta.id}`;

  if (destacada) {
    return (
      <article className="tarjeta">
        <img src={imagen} alt={fotoDestacada ? "" : ruta.alt} loading="lazy" />
        <div className="tarjeta-texto">
          <h3>{ruta.nombre}</h3>
          <p>{distancia} · Dificultad {ruta.dificultad}</p>
          <Link to={detalle}>Ver {ruta.nombre}</Link>
        </div>
      </article>
    );
  }

  return (
    <article className="tarjeta tarjeta-ubicacion tarjeta-ruta">
      <div className="tarjeta-img">
        <img src={imagen} alt={ruta.alt} loading="lazy" />
        <div className="tarjeta-etiquetas">
          <span className={ruta.accesible ? "etiqueta etiqueta-destacada" : "etiqueta etiqueta-oferta"}>
            {ruta.accesible ? "Accesible" : "No accesible"}
          </span>
        </div>
      </div>
      <div className="tarjeta-texto">
        <h2>{ruta.nombre}</h2>
        <p className="ruta-descripcion">{ruta.descripcion}</p>
        <dl className="tarjeta-ubicacion-datos">
          <div><dt>Dificultad</dt><dd>{ruta.dificultad}</dd></div>
          <div><dt>Distancia</dt><dd>{distancia}</dd></div>
        </dl>
        <Link
          className="tarjeta-ubicacion-enlace tarjeta-ruta-enlace"
          to={detalle}
          aria-label={`Ver detalle de ${ruta.nombre}`}
        >
          Ver detalle
        </Link>
        <ClimaRuta rutaId={ruta.id} nombre={ruta.nombre} resumen nivel={3} />
      </div>
    </article>
  );
}
