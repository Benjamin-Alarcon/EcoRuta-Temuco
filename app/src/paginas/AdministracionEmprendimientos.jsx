import { useState } from "react";
import FormularioEmprendimiento from "../components/FormularioEmprendimiento.jsx";
import GestionEmprendimientos from "../components/GestionEmprendimientos.jsx";
import ListaMensajes from "../components/ListaMensajes.jsx";
import SolicitudesEmprendimiento from "../components/SolicitudesEmprendimiento.jsx";

export default function AdministracionEmprendimientos() {
  const [version, setVersion] = useState(0);

  return (
    <section className="vista" id="vista-administracion" aria-labelledby="titulo-administracion">
      <header className="titulo-vista">
        <h1 id="titulo-administracion">Administración</h1>
        <p>
          Revisa solicitudes, administra los emprendimientos publicados y consulta
          los mensajes recibidos.
        </p>
      </header>

      <div className="admin-rejilla">
        <FormularioEmprendimiento onCreado={() => setVersion((actual) => actual + 1)} />
        <GestionEmprendimientos actualizar={version} />
        <SolicitudesEmprendimiento
          onAprobada={() => setVersion((actual) => actual + 1)}
        />
        <ListaMensajes />
      </div>
    </section>
  );
}
