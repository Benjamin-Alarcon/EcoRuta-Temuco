import { useEffect, useState } from "react";
import { cargarClimaTemuco, describirCielo } from "../clima.js";
import { buscarDestino, enlaceLugar, nombreLugar } from "../nominatim.js";

export default function DatosEnVivoInicio() {
  const [tiempo, setTiempo] = useState(null);
  const [cerro, setCerro] = useState(null);

  useEffect(() => {
    let activo = true;

    cargarClimaTemuco().then(
      (clima) => {
        if (activo) setTiempo(clima ? { clima } : { error: "No hay datos actuales para Temuco." });
      },
      () => {
        if (activo) setTiempo({ error: "No se pudo consultar el clima de Temuco." });
      },
    );

    buscarDestino("Cerro Ñielol").then(
      (lugares) => {
        if (!activo) return;
        const lugar = lugares.find(nombreLugar);
        setCerro(lugar ? { lugar } : { error: "No se encontraron resultados para Cerro Ñielol." });
      },
      () => {
        if (activo) setCerro({ error: "No se pudo consultar Cerro Ñielol en el mapa." });
      },
    );

    return () => {
      activo = false;
    };
  }, []);

  const clima = tiempo?.clima;
  const lugar = cerro?.lugar;
  const domicilio = lugar?.address;
  const comuna = domicilio?.municipality || domicilio?.city || domicilio?.town;

  return (
    <section className="estado-inicio" aria-label="Clima y ubicación">
      <section aria-labelledby="inicio-clima-titulo">
        <h2 id="inicio-clima-titulo">Clima actual en Temuco</h2>
        <p className="estado-inicio-dato" role="status">
          {!tiempo && "Consultando el clima…"}
          {tiempo?.error}
          {clima && <><strong>{clima.temperature_2m} °C</strong> · {describirCielo(clima.weather_code)}</>}
        </p>
        <small>Fuente: <a href="https://open-meteo.com/">Open-Meteo</a>.</small>
      </section>

      <section aria-labelledby="inicio-lugar-titulo">
        <h2 id="inicio-lugar-titulo">Cerro Ñielol en el mapa</h2>
        <p className="estado-inicio-dato" role="status">
          {!cerro && "Buscando Cerro Ñielol…"}
          {cerro?.error}
          {lugar && <><strong>{nombreLugar(lugar)}</strong>{comuna && <> · {comuna}</>}</>}
        </p>
        {lugar && <a className="estado-inicio-mapa" href={enlaceLugar(lugar)}>Ver en el mapa</a>}
        <small>Fuente: Nominatim · Datos © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</small>
      </section>
    </section>
  );
}
