import PuntosInteresOSM from "../components/PuntosInteresOSM.jsx";

const DESTINOS = [
  {
    nombre: "Playa Grande de Pucón",
    imagen: "images.jpg",
    alt: "Lago y playa en la zona lacustre",
    lugar: "Pucón",
    etiqueta: "Acceso gratuito",
    descripcion:
      "Playa urbana sobre el lago Villarrica, con servicios, gastronomía y actividades náuticas durante la temporada estival.",
    detalles: [
      ["Precio", "acceso público gratuito; estacionamientos y servicios tienen costo"],
      ["Acceso", "ruta CH-199, a unos 80 km de Temuco"],
      ["Mejor época", "diciembre a marzo"],
    ],
    seguridad:
      "Báñate solo en zonas habilitadas, respeta las banderas y no ingreses al lago cuando haya viento o marejadas.",
  },
  {
    nombre: "Parque Nacional Conguillío",
    imagen: "conguillio-national-park.jpg",
    alt: "Bosque nativo y paisaje del Parque Nacional Conguillío",
    lugar: "Conguillío",
    etiqueta: "Parque Nacional",
    descripcion:
      "Bosques de araucaria, escoriales volcánicos y vistas al volcán Llaima. Cuenta con senderos y zonas de camping.",
    detalles: [
      ["Precio", "tarifas referenciales; confirma valores y reservas en CONAF"],
      ["Acceso", "ruta S-51, a unos 120 km de Temuco"],
      ["Recomendación", "revisa el estado de caminos y senderos antes de salir"],
    ],
    seguridad:
      "Los caminos pueden ser de ripio. Respeta la velocidad, no alimentes a la fauna y sigue las indicaciones de CONAF.",
  },
  {
    nombre: "Termas de Huife",
    imagen: "termas-del-huife.jpg",
    alt: "Piscinas termales de Huife rodeadas de bosque",
    lugar: "Pucón",
    etiqueta: "Reserva previa",
    descripcion:
      "Piscinas termales naturales rodeadas de bosque, con servicios de alimentación y descanso en el sector de Huife.",
    detalles: [
      ["Precio", "confirma tarifas y disponibilidad directamente con el recinto"],
      ["Acceso", "camino a Huife, a unos 34 km de Pucón"],
      ["Mejor época", "todo el año"],
    ],
    seguridad:
      "Respeta los horarios y las indicaciones del recinto. Mantente hidratado y sigue las recomendaciones para el uso de piscinas termales.",
  },
  {
    nombre: "Museo Regional de La Araucanía",
    imagen: "mapa-araucania.png",
    alt: "Mapa de la Región de La Araucanía",
    lugar: "Temuco",
    etiqueta: "Patrimonio regional",
    descripcion:
      "Espacio de conservación y difusión del patrimonio cultural y arqueológico de la región, con muestras sobre el pueblo mapuche.",
    detalles: [
      ["Precio", "confirma horarios y condiciones de acceso antes de la visita"],
      ["Acceso", "Av. Alemania 84, Temuco"],
      ["Recomendación", "visita en horario diurno"],
    ],
    seguridad:
      "Revisa los horarios de atención y las indicaciones del museo antes de planificar tu visita.",
  },
];

export default function Destinos() {
  return (
    <section className="contenido">
      <h1>Destinos</h1>
      <p>Conoce cuatro lugares de La Araucanía para planificar tu próxima visita.</p>
      <section className="rejilla" aria-label="Cuatro destinos destacados">
        {DESTINOS.map((destino) => (
          <article className="tarjeta tarjeta-destino" key={destino.nombre}>
            <div className="tarjeta-img">
              <img
                src={`${import.meta.env.BASE_URL}img/${destino.imagen}`}
                alt={destino.alt}
                loading="lazy"
              />
              <div className="tarjeta-etiquetas">
                <span className="etiqueta etiqueta-tipo">{destino.lugar}</span>
                <span className="etiqueta etiqueta-destacada">{destino.etiqueta}</span>
              </div>
            </div>
            <div className="tarjeta-cuerpo">
              <h2>{destino.nombre}</h2>
              <p>{destino.descripcion}</p>
              <dl className="ficha">
                {destino.detalles.map(([titulo, detalle]) => (
                  <div key={titulo}>
                    <dt>{titulo}:</dt> <dd>{detalle}</dd>
                  </div>
                ))}
              </dl>
              <p className="aviso-seguridad">
                <strong>Antes de ir:</strong> {destino.seguridad}
              </p>
            </div>
          </article>
        ))}
      </section>
      <p className="nota-tarifas">
        Tarifas, horarios y condiciones de acceso pueden cambiar. Confírmalos con
        los sitios oficiales de cada parque, recinto o atractivo antes de viajar.
      </p>
      <PuntosInteresOSM />
    </section>
  );
}
