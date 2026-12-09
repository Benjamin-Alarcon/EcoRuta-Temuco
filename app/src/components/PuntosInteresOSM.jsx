import { useEffect, useRef, useState } from "react";

import { buscarDestino, DESTINOS, enlaceLugar, nombreLugar } from "../nominatim.js";

export default function PuntosInteresOSM() {
  const [destino, setDestino] = useState(DESTINOS[0]);
  const [busqueda, setBusqueda] = useState(null);
  const [resultado, setResultado] = useState(null);
  const solicitudEnCurso = useRef(null);

  const cargando = Boolean(busqueda && !resultado);
  const lugares = resultado?.lugares ?? [];
  const error = resultado?.error;
  const sinResultados = Boolean(resultado && !error && lugares.length === 0);
  let mensajeEstado = "";
  if (cargando) {
    mensajeEstado = "Buscando lugares…";
  } else if (sinResultados) {
    mensajeEstado = `No se encontraron lugares para ${busqueda.destino}.`;
  } else if (lugares.length === 1) {
    mensajeEstado = "Se encontró 1 lugar.";
  } else if (lugares.length > 1) {
    mensajeEstado = `Se encontraron ${lugares.length} lugares.`;
  }

  useEffect(() => {
    if (!busqueda) return undefined;

    let activo = true;

    buscarDestino(busqueda.destino)
      .then((datos) => {
        if (activo && solicitudEnCurso.current === busqueda) {
          setResultado({ lugares: datos });
        }
      })
      .catch(() => {
        if (activo && solicitudEnCurso.current === busqueda) {
          setResultado({ error: "No se pudieron cargar los lugares de OpenStreetMap." });
        }
      })
      .finally(() => {
        if (activo && solicitudEnCurso.current === busqueda) solicitudEnCurso.current = null;
      });

    return () => {
      activo = false;
    };
  }, [busqueda]);

  function cambiarDestino(evento) {
    solicitudEnCurso.current = null;
    setDestino(evento.target.value);
    setBusqueda(null);
    setResultado(null);
  }

  function iniciarBusqueda() {
    if (cargando || solicitudEnCurso.current) return;

    const solicitud = { destino };
    solicitudEnCurso.current = solicitud;
    setResultado(null);
    setBusqueda(solicitud);
  }

  return (
    <section className="panel-mapa" aria-labelledby="titulo-osm">
      <h2 id="titulo-osm">Lugares en OpenStreetMap</h2>
      <div className="busqueda-destino">
        <label htmlFor="destino-osm">Elige un destino público de EcoRuta</label>
        <select id="destino-osm" value={destino} onChange={cambiarDestino}>
          {DESTINOS.map((opcion) => (
            <option key={opcion} value={opcion}>{opcion}</option>
          ))}
        </select>
        <button
          className="boton"
          type="button"
          onClick={iniciarBusqueda}
          aria-disabled={cargando}
        >
          Buscar ubicación
        </button>
      </div>

      <div className={sinResultados ? "sin-resultados" : "estado"} role="status">
        {mensajeEstado}
      </div>
      <div className={error ? "lista estado error" : undefined} role="alert">{error}</div>
      {lugares.length > 0 && (
        <>
          <div className="puntos-osm">
            {lugares.map((lugar) => {
              const nombre = nombreLugar(lugar) || busqueda.destino;
              const enlace = enlaceLugar(lugar);
              return (
                <article className="tarjeta tarjeta-osm" key={`${lugar.osm_type}-${lugar.osm_id}`}>
                  <div className="tarjeta-texto">
                    <h3>{nombre}</h3>
                    <p>{lugar.display_name}</p>
                    <a href={enlace} target="_blank" rel="noreferrer">Ver {nombre} en OpenStreetMap</a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="puntos-osm-atribucion">
            Datos ©{" "}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
              OpenStreetMap contributors
            </a>
            , disponibles bajo licencia ODbL.
          </p>
        </>
      )}
    </section>
  );
}
