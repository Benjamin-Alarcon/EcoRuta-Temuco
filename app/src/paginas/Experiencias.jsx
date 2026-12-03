import { Link } from "react-router";

const EXPERIENCIAS = [
  {
    id: "camping",
    nombre: "Camping Los Lingues",
    imagen: "/img/images.jpg",
    alt: "Lago y paisaje natural",
    tipo: "Naturaleza",
    descripcion:
      "Una idea para descansar al aire libre y conocer el entorno lacustre. Revisa el acceso, las normas del lugar y el pronóstico antes de salir.",
    detalle: "Para quienes buscan una escapada tranquila en la naturaleza.",
  },
  {
    id: "llaima",
    nombre: "Entorno del volcán Llaima",
    imagen: "/img/llaima-volcano-642125.webp",
    alt: "Volcán Llaima rodeado de bosque",
    tipo: "Montaña",
    descripcion:
      "Descubre paisajes volcánicos y bosques de la zona andina. Las condiciones del terreno y el acceso pueden cambiar.",
    detalle: "Antes de visitar, revisa información oficial y las",
    enlaceRutas: true,
  },
  {
    id: "canopy",
    nombre: "Canopy",
    imagen: "/img/experiencia-canopy.jpg",
    alt: "Persona practicando canopy con casco y arnés",
    tipo: "Aventura",
    descripcion:
      "Una forma de observar el bosque desde otra perspectiva. Consulta condiciones, equipamiento y requisitos directamente con operadores habilitados.",
    detalle: "Actividad sujeta a condiciones del lugar y del clima.",
  },
];

export default function Experiencias() {
  return (
    <div className="contenido">
      <section
        className="encabezado-pagina"
        aria-labelledby="titulo-experiencias"
      >
        <span className="presentacion-lugar">La Araucanía, Chile</span>
        <h1 id="titulo-experiencias">Experiencias para descubrir</h1>
        <p>
          Explora actividades al aire libre y lugares que forman parte de EcoRuta
          Temuco. Elige una idea para planificar tu próxima salida.
        </p>
      </section>

      <section className="rejilla" aria-label="Actividades turísticas">
        {EXPERIENCIAS.map((experiencia) => (
          <article
            key={experiencia.id}
            id={experiencia.id}
            className="tarjeta tarjeta-experiencia"
          >
            <div className="tarjeta-img">
              <img
                src={experiencia.imagen}
                alt={experiencia.alt}
                loading="lazy"
              />
              <span className="tarjeta-etiquetas">
                <span className="etiqueta etiqueta-tipo">{experiencia.tipo}</span>
              </span>
            </div>
            <div className="tarjeta-cuerpo">
              <h2>{experiencia.nombre}</h2>
              <p>{experiencia.descripcion}</p>
              <p className="detalle-experiencia">
                {experiencia.detalle}
                {experiencia.enlaceRutas && (
                  <>
                    {" "}
                    <Link to="/rutas">rutas disponibles</Link>.
                  </>
                )}
              </p>
            </div>
          </article>
        ))}

        {/* TODO (segunda mitad): agregar las tarjetas de Rafting, Cabalgatas y Paintball. */}
      </section>

      {/* TODO (segunda mitad): agregar la sección "Planifica con información actualizada" y el botón a /packs. */}
    </div>
  );
}
