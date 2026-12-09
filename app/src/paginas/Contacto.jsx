import { useState } from "react";
import { useSearchParams } from "react-router";
import { API_URL } from "../api.js";

const VACIO = {
  nombre: "",
  correo: "",
  asunto: "",
  contenido: "",
  descripcion: "",
  numero: "",
};

function crearSolicitudKey() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function Contacto() {
  const [parametros, setParametros] = useSearchParams();
  const tipo = parametros.get("tramite") === "emprendimiento" ? "emprendimiento" : "mensaje";
  const [formulario, setFormulario] = useState(VACIO);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [confirmacion, setConfirmacion] = useState("");

  function actualizar(evento) {
    const { name, value } = evento.target;
    setFormulario((actual) => ({ ...actual, [name]: value }));
  }

  function cambiarTipo(evento) {
    const nuevosParametros = new URLSearchParams(parametros);
    if (evento.target.value === "emprendimiento") {
      nuevosParametros.set("tramite", "emprendimiento");
    } else {
      nuevosParametros.delete("tramite");
    }
    setParametros(nuevosParametros, { replace: true });
    setError("");
    setConfirmacion("");
  }

  async function enviar(evento) {
    evento.preventDefault();
    setError("");
    setConfirmacion("");

    const nombre = formulario.nombre.trim();
    const correo = formulario.correo.trim();
    if (!nombre || !correo) {
      setError("Completa tu nombre y correo.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      setError("Escribe un correo válido.");
      return;
    }

    const esEmprendimiento = tipo === "emprendimiento";
    const asunto = formulario.asunto.trim();
    const contenido = formulario.contenido.trim();
    const descripcion = formulario.descripcion.trim();
    const numero = formulario.numero.trim();

    if (esEmprendimiento && (!descripcion || !numero)) {
      setError("Completa la descripción y el teléfono de tu emprendimiento.");
      return;
    }
    if (!esEmprendimiento && (!asunto || !contenido)) {
      setError("Completa el asunto y el contenido del mensaje.");
      return;
    }

    const endpoint = esEmprendimiento ? "solicitudesEmprendimiento" : "mensajes";
    const datos = esEmprendimiento
      ? {
          nombre,
          correo,
          descripcion,
          numero,
          solicitudKey: crearSolicitudKey(),
          fecha: new Date().toISOString().slice(0, 19),
        }
      : {
          nombre,
          correo,
          asunto,
          contenido,
          fecha: new Date().toISOString().slice(0, 19),
        };

    setEnviando(true);
    try {
      const respuesta = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      if (respuesta.status !== 201) {
        throw new Error(`La API respondió ${respuesta.status}`);
      }
      setFormulario(VACIO);
      setConfirmacion(
        esEmprendimiento
          ? "Solicitud recibida. El equipo la revisará antes de publicarla."
          : "Mensaje enviado correctamente.",
      );
    } catch {
      setError("No se pudo enviar. Revisa que la API esté funcionando e inténtalo de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="vista" id="vista-contacto" aria-labelledby="titulo-contacto">
      <header className="con-foto titulo-vista">
        <img
          className="foto-encabezado"
          src={`${import.meta.env.BASE_URL}img/maqueta/portada-contacto.webp`}
          style={{ objectPosition: "56% 50%" }}
          alt=""
        />
        <h1 id="titulo-contacto">Contacto</h1>
        <p>Envíanos una consulta o presenta tu emprendimiento.</p>
      </header>

      <form className="panel formulario formulario-vista" onSubmit={enviar} aria-labelledby="titulo-form-contacto">
        <h2 id="titulo-form-contacto">
          {tipo === "mensaje" ? "Contáctanos" : "Presenta tu emprendimiento"}
        </h2>

        <label htmlFor="tipo-contacto">¿Qué deseas hacer?</label>
        <select id="tipo-contacto" value={tipo} onChange={cambiarTipo}>
          <option value="mensaje">Enviar un mensaje</option>
          <option value="emprendimiento">Presentar un emprendimiento</option>
        </select>

        <label htmlFor="contacto-nombre">
          {tipo === "mensaje" ? "Nombre" : "Nombre del emprendimiento o responsable"}
        </label>
        <input
          id="contacto-nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          value={formulario.nombre}
          onChange={actualizar}
          required
        />

        <label htmlFor="contacto-correo">Correo electrónico</label>
        <input
          id="contacto-correo"
          name="correo"
          type="email"
          autoComplete="email"
          value={formulario.correo}
          onChange={actualizar}
          required
        />

        {tipo === "mensaje" ? (
          <>
            <label htmlFor="contacto-asunto">Asunto</label>
            <input
              id="contacto-asunto"
              name="asunto"
              type="text"
              value={formulario.asunto}
              onChange={actualizar}
              required
            />

            <label htmlFor="contacto-contenido">Contenido</label>
            <textarea
              id="contacto-contenido"
              name="contenido"
              rows="4"
              value={formulario.contenido}
              onChange={actualizar}
              required
            />
          </>
        ) : (
          <>
            <label htmlFor="contacto-telefono">Teléfono de contacto</label>
            <input
              id="contacto-telefono"
              name="numero"
              type="tel"
              autoComplete="tel"
              value={formulario.numero}
              onChange={actualizar}
              required
            />

            <label htmlFor="contacto-descripcion">Descripción del emprendimiento</label>
            <textarea
              id="contacto-descripcion"
              name="descripcion"
              rows="4"
              value={formulario.descripcion}
              onChange={actualizar}
              required
            />
          </>
        )}

        <button className="boton" type="submit" disabled={enviando}>
          {enviando ? "Enviando…" : tipo === "mensaje" ? "Enviar mensaje" : "Enviar solicitud"}
        </button>

        {error && <p className="estado error" role="alert">{error}</p>}
        {confirmacion && <p className="estado" role="status">{confirmacion}</p>}
      </form>
    </section>
  );
}
