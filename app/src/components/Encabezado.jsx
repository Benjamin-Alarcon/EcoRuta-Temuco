import { Link, NavLink } from "react-router";
import { useState } from "react";

const logoEcoruta = `${import.meta.env.BASE_URL}img/logoecoruta.svg`;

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

  function seleccionarEnlace() {
    if (menuAbierto) {
      setMenuAbierto(false);
      document.getElementById("contenido-principal")?.focus();
    }
  }
  return (
    <header>
      <nav id="cont-nav" aria-label="Navegación principal">
        <Link to="/" id="logo-link">
          <img src={logoEcoruta} alt="Logo EcoRuta Temuco" id="logo" />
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
                onClick={seleccionarEnlace}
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
