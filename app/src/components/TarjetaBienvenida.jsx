import { Link } from "react-router";
export default function TarjetaBienvenida(){
    return (
        <section id="inicio" className="portada" aria-labelledby="titulo-inicio">
            <h1 id="titulo-inicio">
                <span>Vive la Araucanía</span>{" "}
                <span>de una forma diferente</span>
            </h1>
            <p>Explora experiencias al aire libre en La Araucanía: canopy, rafting, cabalgatas y más.</p>
            <Link to="/experiencias" className="boton">
                Ver experiencias
            </Link>
        </section>
    )
}
