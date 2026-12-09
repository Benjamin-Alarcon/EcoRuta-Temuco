import { Fragment } from "react";
import { Link } from "react-router";
import instagram from "../../../recursos/ecoruta/imagenes/instagram.svg";
import facebook from "../../../recursos/ecoruta/imagenes/facebook.svg";

import creditos from "../../../recursos/ecoruta/creditos.json";

export default function PiePagina({ vista }) {
  const creditosDeVista = Object.hasOwn(creditos, vista) ? creditos[vista] : [];

  return (
    <footer id="contacto" className="pie">
      <div className="pie-superior">
        <div className="pie-contenedor">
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
      </div>

      <div className="pie-inferior">
        <div className="pie-creditos-contenedor">
          <p className="copyright">EcoRuta Temuco</p>
          <div className="creditos-fotos">
            {[...creditos.global, ...creditosDeVista].map((credito) => (
              <p key={credito[1].url}>
                {credito.map((parte, indice) =>
                  typeof parte === "string" ? (
                    <Fragment key={indice}>{parte}</Fragment>
                  ) : (
                    <a key={parte.url} href={parte.url}>{parte.texto}</a>
                  ),
                )}
              </p>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}