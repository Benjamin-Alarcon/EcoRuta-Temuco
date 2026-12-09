import TarjetaUbicacion from "./TarjetaUbicacion.jsx";

export default function ListaUbicaciones({
  ubicaciones,
  titulo = "Rutas destacadas",
  nivel = 2,
  ariaLabelledBy,
  mostrarClima = false,
}) {
  return (
    <section
      id="experiencias"
      className="tours tours-rutas"
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabelledBy ? undefined : titulo}
    >
      {ubicaciones.map((ubicacion) => (
        <TarjetaUbicacion
          key={ubicacion.id}
          id={ubicacion.id}
          nombre={ubicacion.nombre}
          imagen={ubicacion.imagen}
          alt={ubicacion.alt}
          descripcion={ubicacion.descripcion}
          tipo={ubicacion.tipo}
          etiqueta={ubicacion.etiqueta}
          varianteEtiqueta={ubicacion.varianteEtiqueta}
          duracion={ubicacion.duracion}
          nivel={nivel}
          mostrarClima={mostrarClima}
        />
      ))}
    </section>
  );
}