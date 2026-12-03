import { useState } from "react";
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

export default function Nosotros() {
  const [tipo, setTipo] = useState("mensaje");
  const [formulario, setFormulario] = useState(VACIO);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [confirmacion, setConfirmacion] = useState("");

  function actualizar(evento) {
    const { name, value } = evento.target;
    setFormulario((actual) => ({ ...actual, [name]: value }));
  }

  function cambiarTipo(evento) {
    setTipo(evento.target.value);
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
    <div className="contenido contenido-nosotros">
      <section className="encabezado-pagina" aria-labelledby="titulo-nosotros">
        <span className="presentacion-lugar">EcoRuta Temuco</span>
        <h1 id="titulo-nosotros">Nosotros</h1>
        <p>
          Somos un equipo dedicado a mostrar los caminos, la cultura y los
          emprendimientos de La Araucanía. Escríbenos y te responderemos.
        </p>
      </section>

      <section className="fila" aria-labelledby="mision">
        <div className="fila-texto">
          <h2 id="mision">Misión</h2>
          <p>
            Ayudamos tanto a agencias de turismo interesadas en encontrar clientela,
            como a los mismos clientes buscando diferentes áreas de turismo dentro de la zona.
          </p>
        </div>
        <figure className="fila-imagen">
          <img
            src={`${import.meta.env.BASE_URL}img/mision-nosotros.jpg`}
            alt="Manos juntas de diferentes personas"
            loading="lazy"
          />
          <figcaption>Unir personas y experiencias</figcaption>
        </figure>
      </section>

      <section className="fila" aria-labelledby="vision">
        <div className="fila-texto">
          <h2 id="vision">Visión</h2>
          <p>
            Ser una plataforma unificadora donde turistas de todo tipo y nacionalidades
            encuentren un lugar único para planificar y gestionar su próximo viaje
            dentro de la novena región de La Araucanía de manera sencilla y confiable.
          </p>
        </div>
        <figure className="fila-imagen">
          <img
            src={`${import.meta.env.BASE_URL}img/mapa-araucania.png`}
            alt="Mapa de Chile"
            loading="lazy"
          />
          <figcaption>Unidos por Chile y la Región</figcaption>
        </figure>
      </section>

      <section className="fila" aria-labelledby="valores">
        <div className="fila-texto">
          <h2 id="valores">Valores</h2>
          <p>
            Solidaridad y respeto con el medio ambiente y los usuarios
            tanto turistas como emprendedores.
          </p>
        </div>
        <figure className="fila-imagen">
          <img
            src={`${import.meta.env.BASE_URL}img/familia-camping.jpg`}
            alt="Camping familiar en el bosque"
            loading="lazy"
          />
          <figcaption>Siempre cuidar la naturaleza al viajar</figcaption>
        </figure>
      </section>

      <form className="formulario" onSubmit={enviar} aria-labelledby="titulo-form-mensaje">
        <h4 id="titulo-form-mensaje">
          {tipo === "mensaje" ? "Contáctanos" : "Presenta tu emprendimiento"}
        </h4>

        <label htmlFor="tipo-contacto">¿Qué deseas hacer?</label>
        <select id="tipo-contacto" value={tipo} onChange={cambiarTipo}>
          <option value="mensaje">Enviar un mensaje</option>
          <option value="emprendimiento">Presentar un emprendimiento</option>
        </select>

        <label htmlFor="contacto-nombre">{tipo === "mensaje" ? "Nombre" : "Nombre del emprendimiento o responsable"}</label>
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
    </div>
  );
}
