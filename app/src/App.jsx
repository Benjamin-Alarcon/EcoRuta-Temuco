import { useEffect, useRef } from "react";
import { Routes, Route, matchPath, useLocation } from "react-router";
import { EN_PUBLICACION } from "./api.js";
import AvisoPublicacion from "./components/AvisoPublicacion.jsx";
import Encabezado from "./components/Encabezado.jsx";
import PiePagina from "./components/PiePagina.jsx";
import Inicio from "./paginas/Inicio.jsx";
import Rutas from "./paginas/Rutas.jsx";
import DetalleRuta from "./paginas/DetalleRuta.jsx";
import Destinos from "./paginas/Destinos.jsx";
import Experiencias from "./paginas/Experiencias.jsx";
import Emprendimientos from "./paginas/Emprendimientos.jsx";
import AdministracionEmprendimientos from "./paginas/AdministracionEmprendimientos.jsx";
import Packs from "./paginas/Packs.jsx";
import Nosotros from "./paginas/Nosotros.jsx";
import Contacto from "./paginas/Contacto.jsx";
import NoEncontrada from "./paginas/NoEncontrada.jsx";

const titulosPorRuta = {
  "/": "Inicio",
  "/aplicacion": "Aplicación",
  "/rutas": "Rutas",
  "/destinos": "Destinos",
  "/experiencias": "Experiencias",
  "/emprendimientos": "Emprendimientos",
  "/administracion": "Administración",
  "/packs": "Packs",
  "/nosotros": "Nosotros",
  "/contacto": "Contacto",
};

function App() {
  const { pathname } = useLocation();
  const rutaAnterior = useRef(pathname);

  useEffect(() => {
    const ruta = pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const titulo =
      titulosPorRuta[ruta] ??
      (matchPath("/rutas/:id", ruta)
        ? "Detalle de ruta"
        : "Página no encontrada");

    document.title = `${titulo} | EcoRuta Temuco`;

    if (rutaAnterior.current !== pathname) {
      rutaAnterior.current = pathname;
      document.getElementById("contenido-principal")?.focus();
    }
  }, [pathname]);

  return (
    <div className="sitio-maqueta">
      <a
        className="salto"
        href="#contenido-principal"
        onClick={(evento) => {
          evento.preventDefault();
          document.getElementById("contenido-principal")?.focus();
        }}
      >
        Saltar al contenido
      </a>
      <img
        className="fondo-pagina"
        src={`${import.meta.env.BASE_URL}img/maqueta/fondo.webp`}
        alt=""
      />
      <Encabezado />
      <main className="contenido" id="contenido-principal" tabIndex={-1}>
        <AvisoPublicacion />
        {pathname === "/aplicacion" && !EN_PUBLICACION && (
          <aside className="panel aviso-app" aria-label="Vista de aplicación">
            <strong>Aplicación de EcoRuta</strong>
            <p>Explora las rutas, consulta el clima y busca ubicaciones en OpenStreetMap.</p>
          </aside>
        )}
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/aplicacion" element={<Inicio />} />
          <Route path="/rutas" element={<Rutas />} />
          <Route path="/rutas/:id" element={<DetalleRuta />} />
          <Route path="/destinos" element={<Destinos />} />
          <Route path="/experiencias" element={<Experiencias />} />
          <Route path="/emprendimientos" element={<Emprendimientos />} />
          <Route path="/administracion" element={<AdministracionEmprendimientos />} />
          <Route path="/packs" element={<Packs />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <PiePagina />
    </div>
  );
}

export default App;
