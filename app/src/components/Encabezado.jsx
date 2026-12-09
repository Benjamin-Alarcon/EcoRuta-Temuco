import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";

const enlaces = [
  { texto: "Inicio", ruta: "/" },
  { texto: "Rutas", ruta: "/rutas" },
  { texto: "Destinos", ruta: "/destinos" },
  { texto: "Experiencias", ruta: "/experiencias" },
  { texto: "Emprendimientos", ruta: "/emprendimientos" },
  { texto: "Packs", ruta: "/packs" },
  { texto: "Nosotros", ruta: "/nosotros" },
  { texto: "Contacto", ruta: "/contacto" },
  { texto: "Abrir aplicación", ruta: "/aplicacion" },
  { texto: "Administración", ruta: "/administracion" },
];

export default function Encabezado() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const boton = useRef(null);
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

  function cerrarConEscape(evento) {
    if (evento.key === "Escape" && menuAbierto) {
      setMenuAbierto(false);
      boton.current?.focus();
    }
  }

  return (
    <header className="cabecera">
      <nav className="navegacion" aria-label="Navegación principal" onKeyDown={cerrarConEscape}>
        <Link className="marca" to="/" aria-label="EcoRuta, inicio" onClick={(evento) => seleccionarEnlace(evento, "/")}>
          EcoRuta
        </Link>
        <button
          className="menu-boton"
          type="button"
          ref={boton}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <ul className="menu" id="menu-principal">
          {enlaces.map(({ texto, ruta }) => (
            <li key={ruta}>
              <NavLink to={ruta} onClick={(evento) => seleccionarEnlace(evento, ruta)} end={ruta === "/"}>
                {texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
