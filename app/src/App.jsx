import { useLayoutEffect, useRef } from "react";
import { Routes, Route, matchPath, useLocation } from "react-router";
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
  "/rutas": "Rutas",
  "/destinos": "Destinos",
  "/experiencias": "Experiencias",
  "/emprendimientos": "Emprendimientos",
  "/administracion": "Administración",
  "/packs": "Packs",
  "/nosotros": "Nosotros",
  "/contacto": "Contacto",
};

function mostrarInicioDeVista() {
  document.getElementById("contenido-principal")?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function App() {
  const { pathname } = useLocation();
  const rutaAnterior = useRef(pathname);
  const ruta = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const vista = ruta === "/" ? "inicio" : ruta.slice(1);

  useLayoutEffect(() => {
    const titulo =
      titulosPorRuta[ruta] ??
      (matchPath("/rutas/:id", ruta)
        ? "Detalle de ruta"
        : "Página no encontrada");

    document.title = `${titulo} | EcoRuta Temuco`;

    if (rutaAnterior.current !== pathname) {
      rutaAnterior.current = pathname;
      mostrarInicioDeVista();
    }
  }, [pathname, ruta]);

  return (
    <div className="pagina-interna tema-ecoruta" data-vista={vista}>
      <a
        className="salto-contenido"
        href="#contenido-principal"
        onClick={(evento) => {
          evento.preventDefault();
          document.getElementById("contenido-principal")?.focus();
        }}
      >
        Saltar al contenido
      </a>
      <Encabezado onSeleccionarVistaActual={mostrarInicioDeVista} />
      <main id="contenido-principal" tabIndex={-1}>
        <AvisoPublicacion />
        <Routes>
          <Route path="/" element={<Inicio />} />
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
      <PiePagina vista={vista} />
    </div>
  );
}

export default App;
