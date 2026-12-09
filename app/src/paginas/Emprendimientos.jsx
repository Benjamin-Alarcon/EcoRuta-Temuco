import { useEffect, useState } from "react";
import { Link } from "react-router";
import { API_URL, EN_PUBLICACION } from "../api.js";

const EMPRENDIMIENTOS_PUBLICADOS = [
  {
    id: "textileria-yovana-morales",
    nombre: "Textilería Yovana Morales Huenchuman",
    descripcion: "Prendas y artículos decorativos en lana de oveja teñida con productos naturales. Cuenta con el Sello Manos Campesinas de INDAP.",
    foto: "tejido-referencial",
    alt: "Tejido mapuche con diseño geométrico",
    leyenda: "Foto referencial de tejido mapuche",
  },
  {
    id: "tain-pewman",
    nombre: "Cooperativa Taiñ Pewman",
    descripcion: "Agrupación de artesanas textiles de Toltén que trabaja el telar y los tintes naturales, comercializando sus creaciones de forma colectiva.",
    foto: "tainpewman",
    alt: "Imagen de la Cooperativa Taiñ Pewman",
  },
  {
    id: "la-rueka",
    nombre: "La Rueka Gestión Creativa",
    descripcion: "Agrupación que acompaña a mujeres artesanas del textil de Pucón, Villarrica y Loncoche con formación, catálogos y difusión de sus obras.",
    foto: "la-rueca",
    alt: "Imagen de La Rueka Gestión Creativa",
  },
];

function FotoEmprendimiento({ nombre }) {
  const perfil = EMPRENDIMIENTOS_PUBLICADOS.find((item) => item.nombre === nombre);
  if (!perfil) return null;

  const imagen = (
    <img
      src={`${import.meta.env.BASE_URL}img/maqueta/${perfil.foto}.webp`}
      alt={perfil.alt}
      loading="lazy"
    />
  );

  if (!perfil.leyenda) return imagen;

  return (
    <figure className="foto-oficio">
      {imagen}
      <figcaption>{perfil.leyenda}</figcaption>
    </figure>
  );
}

export default function Emprendimientos() {
  const [emprendimientos, setEmprendimientos] = useState(EN_PUBLICACION ? EMPRENDIMIENTOS_PUBLICADOS : []);
  const [cargando, setCargando] = useState(!EN_PUBLICACION);
  const [error, setError] = useState("");

  useEffect(() => {
    if (EN_PUBLICACION) return undefined;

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
            "No se pudieron cargar los emprendimientos. ¿Está corriendo la API?",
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
    <section className="vista" id="vista-emprendimientos" aria-labelledby="titulo-emprendimientos">
      <header className="con-foto titulo-vista">
        <img
          className="foto-encabezado"
          src={`${import.meta.env.BASE_URL}img/maqueta/portada-emprendimientos.webp`}
          style={{ objectPosition: "56% 50%" }}
          alt=""
        />
        <h1 id="titulo-emprendimientos">Emprendimientos locales</h1>
        <p>Conoce a quienes trabajan y crean en La Araucanía.</p>
      </header>

      {cargando && <p className="lista estado" role="status">Cargando emprendimientos…</p>}
      {error && <p className="lista estado error" role="alert">{error}</p>}
      {!cargando && !error && (
        <>
          {!EN_PUBLICACION && (
            <p className="estado" role="status">
              {emprendimientos.length}{" "}
              {emprendimientos.length === 1 ? "emprendimiento" : "emprendimientos"}
            </p>
          )}
          {emprendimientos.length > 0 && (
            <section className="tarjetas rejilla-vista" aria-label="Listado de emprendimientos">
              {emprendimientos.map((emprendimiento) => (
                <article key={emprendimiento.id} className="tarjeta tarjeta-emprendimiento">
                  <FotoEmprendimiento nombre={emprendimiento.nombre} />
                  <div className="tarjeta-texto">
                    <h2>{emprendimiento.nombre}</h2>
                    <p>{emprendimiento.descripcion}</p>
                    {(emprendimiento.correo || emprendimiento.numero) && (
                      <dl className="ficha">
                        {emprendimiento.correo && (
                          <div>
                            <dt>Correo:</dt>{" "}
                            <dd><a href={`mailto:${emprendimiento.correo}`}>{emprendimiento.correo}</a></dd>
                          </div>
                        )}
                        {emprendimiento.numero && (
                          <div><dt>Número:</dt>{" "}<dd>{emprendimiento.numero}</dd></div>
                        )}
                      </dl>
                    )}
                  </div>
                </article>
              ))}
            </section>
          )}
        </>
      )}

      <section className="panel llamada" aria-labelledby="titulo-llamada-emprendimiento">
        <h2 id="titulo-llamada-emprendimiento">¿Tienes un emprendimiento local?</h2>
        <Link to="/contacto?tramite=emprendimiento" className="boton">
          Presentar mi emprendimiento
        </Link>
      </section>
    </section>
  );
}
