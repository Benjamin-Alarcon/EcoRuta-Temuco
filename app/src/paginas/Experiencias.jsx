import { Link } from "react-router";

const BASE_URL = import.meta.env.BASE_URL;

const EXPERIENCIAS = [
  {
    id: "camping",
    nombre: "Camping Los Lingues",
    imagen: `${BASE_URL}img/images.jpg`,
    alt: "Lago y paisaje natural",
    tipo: "Naturaleza",
    descripcion:
      "Una idea para descansar al aire libre y conocer el entorno lacustre. Revisa el acceso, las normas del lugar y el pronóstico antes de salir.",
    detalle: "Para quienes buscan una escapada tranquila en la naturaleza.",
  },
  {
    id: "llaima",
    nombre: "Entorno del volcán Llaima",
    imagen: `${BASE_URL}img/llaima-volcano-642125.webp`,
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
    imagen: `${BASE_URL}img/experiencia-canopy.jpg`,
    alt: "Persona practicando canopy con casco y arnés",
    tipo: "Aventura",
    descripcion:
      "Una forma de observar el bosque desde otra perspectiva. Consulta condiciones, equipamiento y requisitos directamente con operadores habilitados.",
    detalle: "Actividad sujeta a condiciones del lugar y del clima.",
  },
  {
    id: "rafting",
    nombre: "Rafting",
    imagen: `${BASE_URL}img/experiencia-rafting.jpg`,
    alt: "Grupo practicando rafting en un río",
    tipo: "Agua",
    descripcion:
      "Explora la posibilidad de recorrer los ríos de la región acompañado por guías y con equipo apropiado.",
    detalle:
      "Verifica el nivel del río, las medidas de seguridad y la operación local.",
  },
  {
    id: "familia",
    nombre: "Cabalgatas",
    imagen: `${BASE_URL}img/experiencia-cabalgatas.jpg`,
    alt: "Persona a caballo por un sendero de montaña",
    tipo: "Familia",
    descripcion:
      "Conoce senderos y paisajes rurales a otro ritmo. Busca recorridos adecuados para la experiencia de cada integrante del grupo.",
    detalle:
      "Confirma acompañamiento, duración y cuidados de los animales con cada operador.",
  },
  {
    id: "paintball",
    nombre: "Paintball",
    imagen: `${BASE_URL}img/experiencia-paintball.jpg`,
    alt: "Jugadores de paintball con máscaras de protección en un bosque",
    tipo: "Grupos",
    descripcion:
      "Una alternativa recreativa para salir en grupo. Revisa las reglas, la protección requerida y la edad mínima con el recinto elegido.",
    detalle:
      "Actividad mencionada por el proyecto; no hay un proveedor publicado.",
  },
];

export default function Experiencias() {
  return (
    <section className="vista" id="vista-experiencias" aria-labelledby="titulo-experiencias">
      <div className="vista-original">
        <header className="con-foto encabezado-pagina">
          <img
            className="foto-encabezado"
            src={`${import.meta.env.BASE_URL}img/maqueta/portada-experiencias.webp`}
            style={{ objectPosition: "57% 56%" }}
            alt=""
          />
          <span className="presentacion-lugar">La Araucanía, Chile</span>
          <h1 id="titulo-experiencias">Experiencias para descubrir</h1>
          <p>
            Explora actividades al aire libre y lugares que forman parte de EcoRuta
            Temuco. Elige una idea para planificar tu próxima salida.
          </p>
        </header>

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
        </section>

        <section className="mensaje" aria-labelledby="experiencias-planifica">
          <h2 id="experiencias-planifica">Planifica con información actualizada</h2>
          <p>
            Estas actividades son ideas para explorar la región. Las fotos ilustran
            cada actividad, pero no acreditan proveedores ni cupos disponibles.
            EcoRuta Temuco aún no publica precios ni reservas para ellas. Confirma
            condiciones con cada recinto u operador antes de viajar.
          </p>
          <Link to="/packs" className="boton">
            Ver ideas de packs
          </Link>
        </section>
      </div>
    </section>
  );
}
