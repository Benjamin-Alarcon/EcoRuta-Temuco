import { EN_PUBLICACION } from "../api.js";
import { useState } from "react";
import FormularioEmprendimiento from "../components/FormularioEmprendimiento.jsx";
import GestionEmprendimientos from "../components/GestionEmprendimientos.jsx";
import ListaMensajes from "../components/ListaMensajes.jsx";
import SolicitudesEmprendimiento from "../components/SolicitudesEmprendimiento.jsx";

export default function AdministracionEmprendimientos() {
  const [version, setVersion] = useState(0);

  if (EN_PUBLICACION) {
    return (
      <section className="contenido mensaje">
        <h1>Administración</h1>
        <p>La administración está disponible en la aplicación local.</p>
      </section>
    );
  }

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

      <section className="rejilla" aria-label="Gestión de emprendimientos">
        <FormularioEmprendimiento onCreado={() => setVersion((actual) => actual + 1)} />
        <GestionEmprendimientos actualizar={version} />
      </section>

      <SolicitudesEmprendimiento
        onAprobada={() => setVersion((actual) => actual + 1)}
      />
      <ListaMensajes />
    </div>
  );
}
