import { useState } from "react";
import { Link, useParams } from "react-router";
import { ubicaciones } from "../datos/listaubicaciones.js";

export default function DetalleRuta() {
  const { id } = useParams();
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  let ruta = null;
  try {
    ruta = ubicaciones.find((r) => r.id === Number(id));
  } catch (e) {
    setError(e);
  } finally {
    setCargando(false);
  }

  if (cargando) {
    return <p className="detalle-aviso">Cargando detalle de la ruta…</p>;
  }

  if (error) {
    return (
      <section className="contenido">
        <p className="detalle-aviso">Error al cargar el detalle de la ruta.</p>
        <Link to="/rutas" className="boton">
          Volver a rutas
        </Link>
      </section>
    );
  }

  if (!ruta) {
    return (
      <section className="contenido">
        <p className="detalle-aviso">
          No existe una ruta con el número {id}.
        </p>
        <Link to="/rutas" className="boton">
          Volver a rutas
        </Link>
      </section>
    );
  }

  return (
    <section className="contenido detalle-ruta">
      <nav className="detalle-navegacion">
        <Link to="/rutas" className="boton-volver">
          ← Volver a rutas
        </Link>
      </nav>

      <div className="detalle-imagen-destacada">
        <img src={ruta.imagen} alt={ruta.alt} />
      </div>

      <h1 className="detalle-titulo">{ruta.nombre}</h1>

      <p className="detalle-descripcion">
        {ruta.tipo} · {ruta.duracion}
        {ruta.dificultad ? ` · Dificultad ${ruta.dificultad}` : ""}
      </p>

      <dl className="detalle-datos">
        {ruta.dificultad && (
          <>
            <dt>Dificultad</dt>
            <dd>{ruta.dificultad}</dd>
          </>
        )}
        <dt>Duración</dt>
        <dd>{ruta.duracion}</dd>
      </dl>

      <span className={"etiqueta etiqueta-" + ruta.varianteEtiqueta}>
        {ruta.etiqueta}
      </span>

      <Link to="/rutas" className="boton">
        Volver a rutas
      </Link>
    </section>
  );
}
