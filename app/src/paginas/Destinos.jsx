import PuntosInteresOSM from "../components/PuntosInteresOSM.jsx";

const DESTINOS = [
  {
    nombre: "Playa Grande de Pucón",
    imagen: "images.jpg",
    alt: "Lago y playa en la zona lacustre",
    comuna: "Pucón",
    variante: "destacada",
    etiqueta: "Acceso gratuito",
    descripcion: "Playa urbana sobre el lago Villarrica, con servicios, gastronomía y actividades náuticas durante la temporada estival.",
    datos: [
      ["Precio:", "acceso público gratuito; estacionamientos y servicios tienen costo"],
      ["Acceso:", "ruta CH-199, a unos 80 km de Temuco"],
      ["Mejor época:", "diciembre a marzo"]
    ],
    seguridad: "báñate solo en zonas habilitadas, respeta las banderas y no ingreses al lago cuando haya viento o marejadas."
  },
  {
    nombre: "Parque Nacional Conguillío",
    imagen: "conguillio-national-park.jpg",
    alt: "Bosque de arboles nativo, lago y volcan de fondo",
    comuna: "Conguillío",
    variante: "destacada",
    etiqueta: "Parque Nacional",
    descripcion: "Bosques de araucaria, escoriales volcánicos y vistas al volcán Llaima. Cuenta con senderos y zonas de camping.",
    datos: [
      ["Precio:", "adulto nacional desde $4.000; extranjero desde $8.000; niños desde $1.500 (tarifas referenciales CONAF)"],
      ["Acceso:", "ruta S-51, a unos 120 km de Temuco"],
      ["Recomendación:", "vehículo alto y estanque lleno"]
    ],
    seguridad: "los caminos son de ripio. Respeta la velocidad, no alimentes a la fauna y revisa el estado de los senderos en CONAF."
  },
  {
    nombre: "Termas de Huife",
    imagen: "termas-del-huife.jpg",
    alt: "Vista de las termas y personas disfrutando de piscinas temperadas",
    comuna: "Pucón",
    variante: "oferta",
    etiqueta: "Reserva previa",
    descripcion: "Piscinas termales naturales rodeadas de bosque, a pocos kilómetros de Pucón. Ofrece servicios de alimentación y descanso.",
    datos: [
      ["Precio:", "entradas referenciales desde $15.000 por adulto; confirma tarifas vigentes"],
      ["Acceso:", "camino a Huife, a unos 34 km de Pucón"],
      ["Mejor época:", "todo el año"]
    ],
    seguridad: "respeta los horarios y las indicaciones del recinto. Mantente hidratado y no ingreses a las termas bajo los efectos del alcohol."
  },
  {
    nombre: "Museo Regional de La Araucanía",
    imagen: "mapa-araucania.png",
    alt: "Mapa de La Araucanía",
    comuna: "Temuco",
    variante: "destacada",
    etiqueta: "Entrada liberada",
    descripcion: "Espacio de conservación y difusión del patrimonio cultural y arqueológico de la región, con muestras sobre el pueblo mapuche.",
    datos: [
      ["Precio:", "entrada liberada; confirma horarios de atención"],
      ["Acceso:", "Av. Alemania 84, Temuco"],
      ["Recomendación:", "visita en horario diurno"]
    ],
    seguridad: "recorrido urbano. Usa estacionamientos habilitados y mantén tus pertenencias a la vista en el centro de Temuco."
  }
];

export default function Destinos() {
  return (
    <section className="contenido" aria-labelledby="titulo-destinos">
      <header className="encabezado-pagina">
        <span className="presentacion-lugar">La Araucanía, Chile</span>
        <h1 id="titulo-destinos">Destinos y tarifas</h1>
        <p>Compara accesos, tarifas de referencia y recomendaciones para tu visita.</p>
        <a
          href="#destino-osm"
          onClick={(evento) => {
            evento.preventDefault();
            document.getElementById("destino-osm")?.focus();
          }}
        >
          Ir al buscador
        </a>
      </header>

      <section className="rejilla" aria-label="Listado de destinos">
        {DESTINOS.map((destino) => (
          <article key={destino.nombre} className="tarjeta tarjeta-destino">
            <div className="tarjeta-img">
              <img
                src={`${import.meta.env.BASE_URL}img/${destino.imagen}`}
                alt={destino.alt}
                loading="lazy"
              />
              <div className="tarjeta-etiquetas">
                <span className="etiqueta etiqueta-tipo">{destino.comuna}</span>
                <span className={`etiqueta etiqueta-${destino.variante}`}>{destino.etiqueta}</span>
              </div>
            </div>
            <div className="tarjeta-cuerpo">
              <h2>{destino.nombre}</h2>
              <p>{destino.descripcion}</p>
              <dl className="ficha">
                {destino.datos.map(([nombre, valor]) => (
                  <div key={nombre}><dt>{nombre}</dt>{" "}<dd>{valor}</dd></div>
                ))}
              </dl>
              <p className="aviso-seguridad"><strong>Seguridad:</strong> {destino.seguridad}</p>
            </div>
          </article>
        ))}
      </section>

      <p className="nota-tarifas">
        Confirma las tarifas referenciales y los horarios con CONAF, los recintos o los operadores antes de viajar.
      </p>
      <PuntosInteresOSM />
    </section>
  );
}
