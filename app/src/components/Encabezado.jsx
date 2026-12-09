import { Link, NavLink, useLocation } from "react-router";
import { useState } from "react";

import logoEcoruta from "../../../recursos/ecoruta/imagenes/logo-ecoruta.png";

const enlaces = [
  { texto: "Inicio", ruta: "/" },
  { texto: "Rutas", ruta: "/rutas" },
  { texto: "Destinos", ruta: "/destinos" },
  { texto: "Experiencias", ruta: "/experiencias" },
  { texto: "Emprendimientos", ruta: "/emprendimientos" },
  { texto: "Packs", ruta: "/packs" },
  { texto: "Nosotros", ruta: "/nosotros" },
  { texto: "Contacto", ruta: "/contacto" },
];
export default function Encabezado() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { pathname } = useLocation();

  function seleccionarEnlace(evento, destino) {
    if (
      !menuAbierto ||
      evento.defaultPrevented ||
      evento.button !== 0 ||
      evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey
    ) {
      return;
    }

    setMenuAbierto(false);

    if (pathname === destino) {
      document.getElementById("contenido-principal")?.focus();
    }
  }

  return (
    <header>
      <nav id="cont-nav" aria-label="Navegación principal">
        <Link to="/" id="logo-link" onClick={(evento) => seleccionarEnlace(evento, "/")}>
          <img src={logoEcoruta} alt="EcoRuta, inicio" width="1729" height="576" />
        </Link>

        <button
          type="button"
          id="menu-boton"
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          aria-controls="nav-lista"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          <span aria-hidden="true">☰</span>
        </button>

        <ul id="nav-lista" role="list">
          {enlaces.map((enlace) => (
            <li key={enlace.ruta} className="boton-nav">
              <NavLink
                to={enlace.ruta}
                onClick={(evento) => seleccionarEnlace(evento, enlace.ruta)}
                end={enlace.ruta === "/"}
                className={({ isActive }) => (isActive ? "activo" : "")}
              >
                {enlace.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
