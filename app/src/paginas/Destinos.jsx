import PuntosInteresOSM from "../components/PuntosInteresOSM.jsx";
import fotoPlayaGrande from "../assets/playa-grande.jpg";
import fotoMuseoRegional from "../assets/museo-regional-araucania.jpg";

const DESTINOS = [
  {
    nombre: "Playa Grande de Pucón",
    imagen: fotoPlayaGrande,
    alt: "Playa urbana de Pucón a orillas del lago Villarrica, con bañistas y el volcán nevado al fondo.",
    comuna: "Pucón",
    variante: "destacada",
    etiqueta: "Acceso gratuito",
    descripcion: "Playa urbana sobre el lago Villarrica, con servicios, gastronomía y actividades náuticas durante la temporada estival.",
    datos: [
      ["Precio:", "acceso público gratuito; estacionamientos y servicios tienen costo"],
      ["Acceso:", "Costanera de Pucón, junto al lago Villarrica. Se puede llegar por calle Lincoyán."],
      ["Mejor época:", "diciembre a marzo"]
    ],
    seguridad: "báñate solo en zonas habilitadas, respeta las banderas y no ingreses al lago cuando haya viento o marejadas."
  },
  {
    nombre: "Parque Nacional Conguillío",
    imagen: `${import.meta.env.BASE_URL}img/conguillio-national-park.jpg`,
    alt: "Araucarias en primer plano y un volcán nevado al fondo, junto a un lago.",
    comuna: "Conguillío",
    variante: "destacada",
    etiqueta: "Parque Nacional",
    descripcion: "Bosques de araucaria, escoriales volcánicos y vistas al volcán Llaima. Cuenta con senderos y zonas de camping.",
    datos: [
      ["Precio:", <>Desde $6.700 CLP por adulto (referencial; el valor y los cupos pueden cambiar según la fecha). Confirma y compra en <a href="https://www.pasesparques.cl/parks/conguillio" target="_blank" rel="noreferrer">Pases Parques</a>.</>],
      ["Acceso:", <>Captrén: todo tipo de vehículo hasta Laguna Captrén; desde ahí se requiere 4x4 para continuar hacia el lago Conguillío. Truful-Truful: vehículos 4x2 hasta el lago Conguillío. Revisa las condiciones antes de viajar en <a href="https://www.pasesparques.cl/parks/conguillio" target="_blank" rel="noreferrer">Pases Parques</a>.</>],
      ["Recomendación:", "vehículo alto y estanque lleno"]
    ],
    seguridad: "los caminos son de ripio. Respeta la velocidad, no alimentes a la fauna y revisa el estado de los senderos en CONAF."
  },
  {
    nombre: "Termas de Huife",
    imagen: `${import.meta.env.BASE_URL}img/termas-del-huife.jpg`,
    alt: "Personas en una piscina termal al aire libre, rodeada de vegetación y construcciones de madera.",
    comuna: "Pucón",
    variante: "oferta",
    etiqueta: "Reserva previa",
    descripcion: "Piscinas termales naturales rodeadas de bosque, a pocos kilómetros de Pucón. Ofrece servicios de alimentación y descanso.",
    datos: [
      ["Precio:", <>Adulto: $40.000; adulto mayor: $32.000; niño: $25.000 CLP (valores referenciales, consultados en diciembre de 2026). <a href="https://termashuife.cl/termas" target="_blank" rel="noreferrer">Confirma tarifas y horarios en el sitio oficial</a>.</>],
      ["Acceso:", <>Camino Huife km 33, Pucón. Desde Pucón, sigue hacia Caburgua y toma el desvío a Huife. <a href="https://termashuife.cl/como-llegar" target="_blank" rel="noreferrer">Ver indicaciones oficiales</a>.</>],
      ["Mejor época:", "todo el año"]
    ],
    seguridad: "respeta los horarios y las indicaciones del recinto. Mantente hidratado y no ingreses a las termas bajo los efectos del alcohol."
  },
  {
    nombre: "Museo Regional de La Araucanía",
    imagen: fotoMuseoRegional,
    alt: "Casa Thiers, edificio claro rodeado de palmeras y jardines, sede del Museo Regional de La Araucanía.",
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
    <section className="vista" id="vista-destinos" aria-labelledby="titulo-destinos">
      <div className="destinos-original">
        <header className="con-foto titulo-vista">
          <img
            className="foto-encabezado"
            src={`${import.meta.env.BASE_URL}img/maqueta/portada-destinos.webp`}
            style={{ objectPosition: "50% 51%" }}
            alt=""
          />
          <h1 id="titulo-destinos">Destinos y tarifas</h1>
          <p>Compara accesos, tarifas de referencia y recomendaciones para tu visita.</p>
          <a
            className="boton salto-mapa"
            href="#destino-osm"
            onClick={(evento) => {
              evento.preventDefault();
              document.getElementById("destino-osm")?.focus();
            }}
          >
            Ir al buscador
          </a>
        </header>

        <section className="rejilla original-rejilla" aria-label="Listado de destinos">
          {DESTINOS.map((destino) => (
            <article key={destino.nombre} className="tarjeta tarjeta-destino">
              <div className="tarjeta-img">
                <img src={destino.imagen} alt={destino.alt} loading="lazy" />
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
      </div>
    </section>
  );
}
