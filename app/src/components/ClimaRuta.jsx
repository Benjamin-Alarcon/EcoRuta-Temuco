import { useEffect, useState } from "react";
import { cargarClima, describirCielo, mostrarAviso } from "../clima.js";

export default function ClimaRuta({ rutaId, nombre }) {
  const [resultado, setResultado] = useState({ estado: "cargando" });

  useEffect(() => {
    let vigente = true;

    cargarClima(rutaId).then(
      (clima) => {
        if (vigente) setResultado({ estado: clima ? "listo" : "sin-datos", clima });
      },
      () => {
        if (vigente) setResultado({ estado: "error" });
      },
    );

    return () => {
      vigente = false;
    };
  }, [rutaId]);

  const { estado, clima } = resultado;

  return (
    <section className="clima" aria-label={"Clima en " + nombre}>
      <h3>Clima en la ruta</h3>
      <p className="clima-estado" role="status">
        {estado === "cargando" && "Cargando clima…"}
        {estado === "listo" && "Clima actualizado."}
        {estado === "sin-datos" && "Sin datos de clima para esta ruta."}
        {estado === "error" && "No se pudo cargar el clima."}
      </p>
      {clima && (
        <>
          <dl className="clima-datos">
            <div><dt>Temperatura</dt><dd>{clima.temperature_2m} °C</dd></div>
            <div><dt>Viento</dt><dd>{clima.wind_speed_10m} km/h</dd></div>
            <div><dt>Cielo</dt><dd>{describirCielo(clima.weather_code)}</dd></div>
          </dl>
          <p className="clima-aviso">{mostrarAviso(clima)}</p>
          <small>Datos de <a href="https://open-meteo.com/">Open-Meteo</a>.</small>
        </>
      )}
    </section>
  );
}
