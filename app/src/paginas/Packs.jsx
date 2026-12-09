import { Link } from "react-router";

const packs = [
  {
    id: "naturaleza",
    nombre: "Escapada de naturaleza",
    imagen: "familia-camping.jpg",
    alt: "Familia acampando en un entorno natural",
    grupo: "Visitantes",
    descripcion:
      "Combina una caminata de baja dificultad con tiempo para conocer el bosque y descansar al aire libre.",
    ideal: "Familias y visitantes que prefieren un ritmo tranquilo.",
    ideas: "Cerro Ñielol, camping y miradores.",
    antes: "Revisa accesos, horarios y condiciones del tiempo.",
  },
  {
    id: "montana",
    nombre: "Montaña y paisaje",
    imagen: "llaima-volcano-642125.webp",
    alt: "Volcán Llaima junto a un bosque",
    grupo: "Visitantes",
    descripcion:
      "Dedica tu salida a los paisajes volcánicos y a las rutas de la zona andina de La Araucanía.",
    ideal: "Quienes disfrutan el senderismo y la fotografía.",
    ideas: "Entorno del Llaima y senderos de Conguillío.",
    antes: "Consulta el estado de los senderos y las indicaciones de CONAF.",
  },
  {
    id: "aventura",
    nombre: "Aventura en grupo",
    imagen: "experiencia-rafting.jpg",
    alt: "Grupo practicando rafting en un río",
    grupo: "Grupos",
    descripcion:
      "Arma una jornada en torno a actividades compartidas, según los intereses y la experiencia de tu grupo.",
    ideal: "Amistades, familias o grupos organizados.",
    ideas: "Canopy, rafting, cabalgatas o paintball.",
    antes: "Verifica los requisitos y las condiciones con cada proveedor.",
  },
];

function TarjetaPack({ pack }) {
  return (
    <article className="tarjeta tarjeta-pack">
      <div className="tarjeta-img">
        <img
          src={`${import.meta.env.BASE_URL}img/${pack.imagen}`}
          alt={pack.alt}
          loading="lazy"
        />
        <div className="tarjeta-etiquetas">
          <span className="etiqueta etiqueta-tipo">{pack.grupo}</span>
        </div>
      </div>

      <div className="tarjeta-cuerpo">
        <h2>{pack.nombre}</h2>
        <p>{pack.descripcion}</p>
        <dl className="ficha">
          <div><dt>Ideal para:</dt>{" "}<dd>{pack.ideal}</dd>
        </div>
          <div><dt>Ideas:</dt>{" "}<dd>{pack.ideas}</dd>
        </div>
          <div><dt>Antes de salir:</dt>{" "}<dd>{pack.antes}
        </dd></div>
        </dl>
        <Link to="/experiencias" className="boton">Ver experiencias</Link>
      </div>
    </article>
  );
}

export default function Packs() {
  return (
    <section className="vista" id="vista-packs" aria-labelledby="titulo-packs">
      <div className="vista-original">
        <header className="con-foto encabezado-pagina">
          <img
            className="foto-encabezado"
            src={`${import.meta.env.BASE_URL}img/maqueta/portada-packs.webp`}
            style={{ objectPosition: "50% 51%" }}
            alt=""
          />
          <span className="presentacion-lugar">La Araucanía, Chile</span>
          <h1 id="titulo-packs">Packs para inspirar tu viaje</h1>
          <p>
            Ideas para combinar actividades y destinos según tu forma de viajar.
            Úsalas como punto de partida para organizar una salida por la región.
          </p>
        </header>

        <p className="nota-tarifas">
          Estos packs son propuestas de recorrido, no productos reservables.
          EcoRuta Temuco todavía no ofrece cotizaciones, pagos ni confirmación de cupos.
        </p>

        <section className="rejilla" aria-label="Ideas de packs">
          {packs.map((pack) => <TarjetaPack key={pack.id} pack={pack} />)}
        </section>

        <section className="mensaje" aria-labelledby="packs-consideraciones">
          <h2 id="packs-consideraciones">Organiza tu recorrido</h2>
          <p>
            Compara las <Link to="/rutas">rutas</Link> y los{" "}
            <Link to="/destinos">destinos</Link> del sitio. Si una actividad
            depende de un operador, confirma directamente sus condiciones.
          </p>
        </section>
      </div>
    </section>
  );
}