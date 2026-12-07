import { Link } from "react-router";
import ClimaRuta from "./ClimaRuta.jsx";

export default function TarjetaUbicacion({
  id,
  nombre,
  imagen,
  alt,
  tipo,
  etiqueta,
  varianteEtiqueta,
  duracion,
  nivel = 2,
}) {
  return (
    <article className="tarjeta tarjeta-ruta">
      <div className="tarjeta-img">
        <img src={imagen} alt={alt} />
        <div className="tarjeta-etiquetas">
          <span className="etiqueta etiqueta-tipo">{tipo}</span>
          <span className={"etiqueta etiqueta-" + varianteEtiqueta}>{etiqueta}</span>
        </div>
        <span className="etiqueta etiqueta-duracion">{duracion}</span>
      </div>
      <div className="tarjeta-texto">
        {nivel === 3 ? <h3>{nombre}</h3> : <h2>{nombre}</h2>}
        <p>{tipo} · {duracion}</p>
        <ClimaRuta key={id} rutaId={id} nombre={nombre} resumen nivel={nivel + 1} />
        <Link className="boton tarjeta-ruta-enlace" to={`/rutas/${id}`} aria-label={`Ver detalle de ${nombre}`}> Ver detalle </Link>
      </div>
    </article>
  );
}