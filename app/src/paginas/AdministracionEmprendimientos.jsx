import { useState } from "react";
import FormularioEmprendimiento from "../components/FormularioEmprendimiento.jsx";
import GestionEmprendimientos from "../components/GestionEmprendimientos.jsx";
import ListaMensajes from "../components/ListaMensajes.jsx";
import SolicitudesEmprendimiento from "../components/SolicitudesEmprendimiento.jsx";

export default function AdministracionEmprendimientos() {
  const [version, setVersion] = useState(0);

  return (
    <div className="contenido">
      <section className="encabezado-pagina" aria-labelledby="titulo-administracion">
        <span className="presentacion-lugar">EcoRuta Temuco</span>
        <h1 id="titulo-administracion">Administración</h1>
        <p>
          Revisa solicitudes, administra los emprendimientos publicados y consulta
          los mensajes recibidos.
        </p>
      </section>

      <section className="paneles-administracion" aria-label="Paneles de administración">
        <FormularioEmprendimiento onCreado={() => setVersion((actual) => actual + 1)} />
        <GestionEmprendimientos actualizar={version} />
        <SolicitudesEmprendimiento onAprobada={() => setVersion((actual) => actual + 1)} />
        <ListaMensajes />
      </section>
    </div>
  );
}
