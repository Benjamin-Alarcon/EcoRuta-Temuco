import { Link, useLocation } from "react-router";
import instagram from "../assets/instagram.jpg";
import facebook from "../assets/facebook.jpg";

export default function PiePagina() {
  const vista = useLocation().pathname.split("/")[1];
  return (
    <footer className="pie">
      <div className="pie-interior">
        <div className="pie-enlaces">
          <nav className="pie-columna" aria-label="Redes sociales">
            <h2>Contáctanos</h2>
            <ul role="list">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={instagram} alt="" className="icono-red" /> Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={facebook} alt="" className="icono-red" /> Facebook
                </a>
              </li>
            </ul>
          </nav>

          <nav className="pie-columna" aria-label="Enlaces del sitio">
            <h2>Explora</h2>
            <ul role="list">
              <li><Link to="/rutas">Rutas</Link></li>
              <li><Link to="/rutas">Senderos</Link></li>
              <li><Link to="/experiencias">Familia</Link></li>
              <li><Link to="/experiencias">Camping</Link></li>
              <li><Link to="/emprendimientos">Emprendimientos</Link></li>
            </ul>
          </nav>
        </div>
        <div className="pie-final">
          <p>EcoRuta Temuco</p>
          <p>
              Foto de fondo:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Volc%C3%A1n_Llaima_y_Laguna_Conguill%C3%ADo,_desde_Sierra_Nevada.jpg">Volcán Llaima y Laguna Conguillío, desde Sierra Nevada</a>, de{' '}
              <a href="https://commons.wikimedia.org/wiki/User:Mpazmarzolo">Mpazmarzolo</a>.{' '}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>.
          </p>
          {vista === "emprendimientos" && (
            <p>
              Foto referencial de Emprendimientos:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Tejido_Telar_Mapuche.jpg">Tejido Telar Mapuche</a>, de Catriel Puel.{' '}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>. Recorte visual para la tarjeta.
            </p>
          )}
          {vista === "rutas" && (
            <p>
              Foto del encabezado:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:%C3%91ielol_Temuco.jpg">Camino en Cerro Ñielol</a>, de Albh.{' '}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>. Versión web redimensionada y encuadrada para el encabezado.
            </p>
          )}
          {vista === "destinos" && (
            <p>
              Foto del encabezado:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:J25_176_Lago_Tinquilco,_Volc%C3%A1n_Villarrica.jpg">Lago Tinquilco y volcán Villarrica</a>, de Falk Arnhold (Falk2).{' '}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>. Versión web redimensionada y encuadrada para el encabezado.
            </p>
          )}
          {vista === "experiencias" && (
            <p>
              Foto del encabezado:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Rafting_en_R%C3%ADo_Trancura_01.JPG">Rafting en el río Trancura</a>, de Marco Antonio Correa Flores.{' '}
              <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es">CC BY-SA 3.0</a>. Versión web redimensionada y encuadrada para el encabezado.
            </p>
          )}
          {vista === "emprendimientos" && (
            <p>
              Foto del encabezado:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Telar_Mapuche.jpg">Telar mapuche en la Feria Artesanal de Villarrica</a>, de Marco Antonio Correa Flores.{' '}
              <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es">CC BY-SA 3.0</a>. Versión web redimensionada y encuadrada para el encabezado.
            </p>
          )}
          {vista === "packs" && (
            <p>
              Foto del encabezado:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:LAGUNA_ARCOIRIS_P.N._CONGUILLIO.jpg">Laguna Arcoíris en Conguillío</a>, de Auquinco 61.{' '}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>. Versión web redimensionada y encuadrada para el encabezado.
            </p>
          )}
          {vista === "nosotros" && (
            <p>
              Foto del encabezado:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Entrada_principal_al_Parque_Isla_Caut%C3%ADn_en_Temuco.jpg">Entrada al Parque Isla Cautín, Temuco</a>, de Matias Ankatu.{' '}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>. Versión web redimensionada y encuadrada para el encabezado.
            </p>
          )}
          {vista === "contacto" && (
            <p>
              Foto del encabezado:{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Temuco_Skyline.jpg">Vista urbana de Temuco</a>, de Paul Lowry.{' '}
              <a href="https://creativecommons.org/licenses/by/2.0/deed.es">CC BY 2.0</a>. Versión web redimensionada y encuadrada para el encabezado.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}