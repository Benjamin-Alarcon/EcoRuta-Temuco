import TarjetaUbicacion from "./TarjetaUbicacion.jsx";

export default function ListaUbicaciones({ ubicaciones, destacadas = false }) {
  const tarjetas = ubicaciones.map((ruta) => (
    <TarjetaUbicacion key={ruta.id} ruta={ruta} destacada={destacadas} />
  ));

  if (destacadas) return <div className="tarjetas">{tarjetas}</div>;

  return (
    <section
      id="experiencias"
      className="tarjetas rejilla-vista lista-rutas-original"
      aria-label="Listado de rutas"
    >
      {tarjetas}
    </section>
  );
}
