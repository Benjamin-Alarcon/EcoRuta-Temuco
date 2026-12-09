import { Link } from "react-router";

const fotoPortada = import.meta.env.BASE_URL + "img/maqueta/portada-inicio.webp";

export default function TarjetaBienvenida() {
  return (
    <section className="portada" id="inicio" aria-labelledby="titulo-inicio">
      <img className="foto-portada" src={fotoPortada} width="1024" height="768" alt="" />
      <div className="portada-contenido">
        <h1 id="titulo-inicio">Vive la Araucanía de una forma diferente</h1>
        <p>Explora experiencias al aire libre en La Araucanía: canopy, rafting, cabalgatas y más.</p>
        <Link to="/experiencias" className="boton">Explorar experiencias</Link>
      </div>
    </section>
  );
}
