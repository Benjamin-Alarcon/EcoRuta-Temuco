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
    <article className="tarjeta">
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
        <ClimaRuta key={id} rutaId={id} nombre={nombre} />
        <Link to={`/rutas/${id}`}>Ver {nombre}</Link>
      </div>
    </article>
  );
}