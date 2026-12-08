document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-contacto");
    const tipo = document.getElementById("tipo-contacto");
    const grupoMensaje = document.getElementById("campos-mensaje");
    const grupoEmprendimiento = document.getElementById("campos-emprendimiento");
    const etiquetaNombre = document.getElementById("etiqueta-nombre");
    const titulo = document.getElementById("titulo-form-contacto");
    const aviso = document.getElementById("aviso-contacto");
    if (!form || !tipo) return;

    function actualizarTipo() {
        const esEmprendimiento = tipo.value === "emprendimiento";
        grupoMensaje.hidden = esEmprendimiento;
        grupoEmprendimiento.hidden = !esEmprendimiento;
        grupoMensaje.querySelectorAll("input, textarea").forEach((campo) => {
            campo.required = !esEmprendimiento;
            campo.disabled = esEmprendimiento;
        });
        grupoEmprendimiento.querySelectorAll("input, textarea").forEach((campo) => {
            campo.required = esEmprendimiento;
            campo.disabled = !esEmprendimiento;
        });
        etiquetaNombre.textContent = esEmprendimiento ? "Nombre del emprendimiento o responsable" : "Nombre";
        titulo.textContent = esEmprendimiento ? "Presenta tu emprendimiento" : "Contáctanos";
        form.querySelector("button[type=submit]").textContent = esEmprendimiento ? "Enviar solicitud" : "Enviar mensaje";
        aviso.textContent = "";
    }

    tipo.addEventListener("change", actualizarTipo);
    form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        aviso.className = "estado";
        const datos = Object.fromEntries(new FormData(form).entries());
        const esEmprendimiento = datos.tipo === "emprendimiento";
        const clave = esEmprendimiento ? "ecoruta:solicitudes" : "ecoruta:mensajes";
        const registro = {
            ...datos,
            fecha: new Date().toISOString(),
            id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
        };
        try {
            const existentes = window.EcoRutaAlmacen.leer(clave, []);
            window.EcoRutaAlmacen.guardar(clave, [...existentes, registro]);
            form.reset();
            actualizarTipo();
            aviso.textContent = esEmprendimiento
                ? "Solicitud guardada en este navegador. Puedes revisarla en Administración."
                : "Mensaje guardado en este navegador para la demostración.";
        } catch {
            aviso.className = "estado error";
            aviso.textContent = "No se pudo guardar en este navegador. Revisa el espacio disponible e inténtalo de nuevo.";
        }
    });
    actualizarTipo();
});
