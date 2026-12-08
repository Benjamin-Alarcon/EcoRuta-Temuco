import { Link } from "react-router";
export default function TarjetaBienvenida(){
    return (
        <section id="inicio" className="portada" aria-labelledby="titulo-inicio">
            <h1 id="titulo-inicio">
                <span>Vive la Araucanía</span>{" "}
                <span>de una forma diferente</span>
            </h1>
            <p>Canopy, rafting, cabalgatas, paintball y más experiencias en Pucón, Villarrica, Temuco y alrededores</p>
            <Link to="/experiencias" className="boton">
                Ver todos los tours
            </Link>
        </section>
    )
}