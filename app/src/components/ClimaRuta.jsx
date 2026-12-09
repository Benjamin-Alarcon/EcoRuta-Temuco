import { useEffect, useState } from "react";
import {
  cargarClima,
  describirCielo,
  mostrarAviso,
} from "../clima.js";

export default function ClimaRuta({
  rutaId,
  nombre,
  resumen = false,
  nivel = 2,
}) {
  const [resultado, setResultado] = useState({ estado: "cargando" });

  useEffect(() => {
    let vigente = true;

    cargarClima(rutaId).then(
      (clima) => {
        if (vigente) {
          setResultado({ estado: clima ? "listo" : "sin-datos", clima });
        }
      },
      () => {
        if (vigente) {
          setResultado({ estado: "error" });
        }
      },
    );

    return () => {
      vigente = false;
    };
  }, [rutaId]);

  const { estado, clima } = resultado;
  const Titulo = `h${nivel}`;

  return (
    <section className={resumen ? "clima clima-resumen" : "clima"} aria-label={`Clima en ${nombre}`}>
      <Titulo className="clima-titulo">Clima en la ruta</Titulo>

      <p className="clima-estado" role="status">
        {estado === "cargando" && "Cargando clima…"}
        {estado === "listo" && (resumen
          ? `${clima.temperature_2m} °C · ${describirCielo(clima.weather_code)} · Viento ${clima.wind_speed_10m} km/h`
          : "Clima actualizado.")}
        {estado === "sin-datos" && "Sin datos de clima para esta ruta."}
        {estado === "error" && "No se pudo cargar el clima."}
      </p>

      {clima && !resumen && (
        <>
          <dl className="clima-datos">
            <div>
              <dt>Temperatura</dt>
              <dd>{clima.temperature_2m} °C</dd>
            </div>
            <div>
              <dt>Viento</dt>
              <dd>{clima.wind_speed_10m} km/h</dd>
            </div>
            <div>
              <dt>Cielo</dt>
              <dd>{describirCielo(clima.weather_code)}</dd>
            </div>
          </dl>

          <p className="clima-aviso">{mostrarAviso(clima)}</p>
        </>
      )}

      {clima && (
        <small>
          Datos de <a href="https://open-meteo.com/">Open-Meteo</a>.
        </small>
      )}
    </section>
  );
}