import { Link } from "react-router";
import ClimaRuta from "./ClimaRuta.jsx";

export default function TarjetaUbicacion({
  id,
  nombre,
  imagen,
  alt,
  descripcion,
  tipo,
  etiqueta,
  varianteEtiqueta,
  duracion,
  nivel = 2,
  mostrarClima = false,
}) {
  return (
    <article className="tarjeta tarjeta-ubicacion tarjeta-ruta">
      <div className="tarjeta-img">
        <img src={imagen} alt={alt} />
        <div className="tarjeta-etiquetas">
          <span className={"etiqueta etiqueta-" + varianteEtiqueta}>{etiqueta}</span>
        </div>
      </div>
      <div className="tarjeta-texto">
        {nivel === 3 ? <h3>{nombre}</h3> : <h2>{nombre}</h2>}
        {descripcion && <p>{descripcion}</p>}
        <dl className="tarjeta-ubicacion-datos">
          <div><dt>Dificultad</dt><dd>{tipo}</dd></div>
          <div><dt>Distancia</dt><dd>{duracion}</dd></div>
        </dl>
        <Link
          className="tarjeta-ubicacion-enlace tarjeta-ruta-enlace"
          to={`/rutas/${id}`}
          aria-label={`Ver detalle de ${nombre}`}
        >
          Ver detalle
        </Link>
        {mostrarClima && <ClimaRuta rutaId={id} nombre={nombre} resumen nivel={nivel + 1} />}
      </div>
    </article>
  );
}
