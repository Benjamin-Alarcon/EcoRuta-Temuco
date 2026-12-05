import { Link } from "react-router";
import FormularioContacto from "../components/FormularioContacto.jsx";

export default function Contacto() {
  return (
    <div className="contenido">
      <section className="encabezado-pagina" aria-labelledby="titulo-contacto">
        <span className="presentacion-lugar">La Araucanía, Chile</span>
        <h1 id="titulo-contacto">Contacto</h1>
        <p>¿Tienes una consulta sobre el proyecto, una ruta o un emprendimiento local?</p>
      </section>

      <FormularioContacto />

      <section className="mensaje" aria-labelledby="contacto-planifica">
        <h2 id="contacto-planifica">Planifica tu visita</h2>
        <p>
          Revisa las <Link to="/rutas">rutas</Link>, los{" "}
          <Link to="/destinos">destinos</Link> y las{" "}
          <Link to="/experiencias">experiencias</Link>. Confirma las condiciones
          vigentes con los recintos y operadores antes de viajar.
        </p>
      </section>
    </div>
  );
}
