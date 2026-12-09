import { fotoMaqueta } from "../recursosVisuales.js";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL, EN_PUBLICACION } from "../api.js";

const fotosEmprendimientos = new Map([
  ["Textilería Yovana Morales Huenchuman", { foto: "tejido-referencial", pie: "Imagen referencial de tejido mapuche." }],
  ["Cooperativa Taiñ Pewman", { foto: "tainpewman" }],
  ["La Rueka Gestión Creativa", { foto: "la-rueca" }],
]);

function FotoEmprendimiento({ nombre }) {
  const recurso = fotosEmprendimientos.get(nombre);
  if (!recurso) return null;
  return (
    <figure className="tarjeta-emprendimiento-foto">
      <img src={fotoMaqueta(recurso.foto)} alt="" loading="lazy" />
      {recurso.pie && <figcaption>{recurso.pie}</figcaption>}
    </figure>
  );
}

export default function Emprendimientos() {
  const [emprendimientos, setEmprendimientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (EN_PUBLICACION) return;
    let activo = true;

    async function cargarEmprendimientos() {
      try {
        setCargando(true);
        setError("");
        const respuesta = await fetch(`${API_URL}/emprendimientos`, {
          cache: "no-store",
        });
        if (!respuesta.ok) {
          throw new Error(`La API respondió ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        if (activo) setEmprendimientos(Array.isArray(datos) ? datos : []);
      } catch {
        if (activo) {
          setError(
            "No se pudieron cargar los emprendimientos. Ejecuta npm run api desde la carpeta app/ y recarga la página.",
          );
        }
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargarEmprendimientos();
    window.addEventListener("ecoruta:emprendimientos-actualizados", cargarEmprendimientos);
    return () => {
      activo = false;
      window.removeEventListener("ecoruta:emprendimientos-actualizados", cargarEmprendimientos);
    };
  }, []);

  return (
    <div className="contenido">
      <section className="encabezado-pagina portada-interna" aria-labelledby="titulo-emprendimientos">
        <span className="presentacion-lugar">La Araucanía, Chile</span>
        <h1 id="titulo-emprendimientos">Emprendimientos locales</h1>
        <p>
          Artesanía, textiles y oficios de la región. Apoya a talleres y cooperativas
          que mantienen viva la cultura de La Araucanía.
        </p>
      </section>

      {EN_PUBLICACION ? (
        <p className="aviso-local" role="note">
          El listado de emprendimientos está disponible al ejecutar la aplicación y la API en local.
        </p>
      ) : cargando ? (
        <p className="lista estado" role="status">Cargando emprendimientos…</p>
      ) : error ? (
        <p className="lista estado error" role="alert">{error}</p>
      ) : (
        <>
          <section className="filtros" aria-label="Resumen de emprendimientos">
            <span aria-live="polite">
              {emprendimientos.length}{" "}
              {emprendimientos.length === 1 ? "emprendimiento" : "emprendimientos"}
            </span>
          </section>

          <section className="rejilla" aria-label="Listado de emprendimientos">
            {emprendimientos.map((emprendimiento) => (
              <article key={emprendimiento.id} className="tarjeta tarjeta-emprendimiento">
                <FotoEmprendimiento nombre={emprendimiento.nombre} />
                <div className="tarjeta-cuerpo">
                  <h2>{emprendimiento.nombre}</h2>
                  <p>{emprendimiento.descripcion}</p>
                  <dl className="ficha">
                    <div>
                      <dt>Correo:</dt>{" "}
                      <dd>
                        <a href={`mailto:${emprendimiento.correo}`}>
                          {emprendimiento.correo}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt>Número:</dt> <dd>{emprendimiento.numero}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </section>

          <section className="mensaje">
            <h2>¿Tienes un emprendimiento local?</h2>
            <p>
              Si tienes un taller, cooperativa o pyme en La Araucanía y quieres sumarte a
              EcoRuta Temuco, revisa el estado de nuestro canal de contacto.
            </p>
            <Link to="/contacto" className="boton">
              presentar mi emprendimiento
            </Link>
          </section>
        </>
      )}
    </div>
  );
}
