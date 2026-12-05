import FormularioContacto from "../components/FormularioContacto.jsx";

export default function Nosotros() {
  return (
    <div className="contenido contenido-nosotros">
      <section className="encabezado-pagina" aria-labelledby="titulo-nosotros">
        <span className="presentacion-lugar">EcoRuta Temuco</span>
        <h1 id="titulo-nosotros">Nosotros</h1>
        <p>
          Somos un equipo dedicado a mostrar los caminos, la cultura y los
          emprendimientos de La Araucanía. Escríbenos y te responderemos.
        </p>
      </section>

      <section className="fila" aria-labelledby="mision">
        <div className="fila-texto">
          <h2 id="mision">Misión</h2>
          <p>
            Ayudamos tanto a agencias de turismo interesadas en encontrar clientela,
            como a los mismos clientes buscando diferentes áreas de turismo dentro de la zona.
          </p>
        </div>
        <figure className="fila-imagen">
          <img
            src={`${import.meta.env.BASE_URL}img/mision-nosotros.jpg`}
            alt="Manos juntas de diferentes personas"
            loading="lazy"
          />
          <figcaption>Unir personas y experiencias</figcaption>
        </figure>
      </section>

      <section className="fila" aria-labelledby="vision">
        <div className="fila-texto">
          <h2 id="vision">Visión</h2>
          <p>
            Ser una plataforma unificadora donde turistas de todo tipo y nacionalidades
            encuentren un lugar único para planificar y gestionar su próximo viaje
            dentro de la novena región de La Araucanía de manera sencilla y confiable.
          </p>
        </div>
        <figure className="fila-imagen">
          <img
            src={`${import.meta.env.BASE_URL}img/mapa-araucania.png`}
            alt="Mapa de Chile"
            loading="lazy"
          />
          <figcaption>Unidos por Chile y la Región</figcaption>
        </figure>
      </section>

      <section className="fila" aria-labelledby="valores">
        <div className="fila-texto">
          <h2 id="valores">Valores</h2>
          <p>
            Solidaridad y respeto con el medio ambiente y los usuarios
            tanto turistas como emprendedores.
          </p>
        </div>
        <figure className="fila-imagen">
          <img
            src={`${import.meta.env.BASE_URL}img/familia-camping.jpg`}
            alt="Camping familiar en el bosque"
            loading="lazy"
          />
          <figcaption>Siempre cuidar la naturaleza al viajar</figcaption>
        </figure>
      </section>

      <FormularioContacto permiteEmprendimiento />
    </div>
  );
}
