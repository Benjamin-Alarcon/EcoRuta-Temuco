document.addEventListener("DOMContentLoaded", () => {
    const iniciales = window.ECORUTA_DATOS?.emprendimientos || [];
    const publicar = (lista) => window.EcoRutaAlmacen.guardar("ecoruta:publicados", lista);
    const leerPublicados = () => window.EcoRutaAlmacen.leer("ecoruta:publicados", iniciales);
    const solicitudes = () => window.EcoRutaAlmacen.leer("ecoruta:solicitudes", []);
    const mensajes = () => window.EcoRutaAlmacen.leer("ecoruta:mensajes", []);

    function itemLista(datos, texto, acciones = []) {
        const li = document.createElement("li");
        li.className = "emprendimiento-admin";
        const strong = document.createElement("strong"); strong.textContent = texto;
        const desc = document.createElement("p"); desc.textContent = datos.descripcion || datos.contenido || "";
        li.append(strong, desc);
        if (datos.correo) {
            const contact = document.createElement("p");
            const mail = document.createElement("a"); mail.href = `mailto:${datos.correo}`; mail.textContent = datos.correo;
            contact.append(mail);
            if (datos.numero) contact.append(document.createTextNode(` · ${datos.numero}`));
            li.append(contact);
        }
        if (datos.fecha) { const date = document.createElement("small"); date.textContent = `Recibida: ${new Date(datos.fecha).toLocaleString("es-CL")}`; li.append(date); }
        acciones.forEach(({ label, action, danger }) => {
            const button = document.createElement("button");
            button.type = "button"; button.className = danger ? "borrar" : "boton"; button.textContent = label;
            button.addEventListener("click", action); li.append(button);
        });
        return li;
    }

    function renderizar() {
        const listaPublicados = document.getElementById("lista-gestion");
        const listaSolicitudes = document.getElementById("lista-solicitudes");
        const listaMensajes = document.getElementById("lista-mensajes");
        const publicados = leerPublicados();
        const pendientes = solicitudes();
        const recibidos = mensajes();
        listaPublicados.replaceChildren();
        listaSolicitudes.replaceChildren();
        listaMensajes.replaceChildren();
        document.getElementById("estado-gestion").textContent = publicados.length ? "" : "No hay emprendimientos registrados.";
        document.getElementById("estado-solicitudes").textContent = pendientes.length ? "" : "No hay solicitudes pendientes.";
        document.getElementById("estado-mensajes").textContent = recibidos.length ? "" : "No hay mensajes recibidos.";

        publicados.forEach((item) => listaPublicados.append(itemLista(item, item.nombre, [{
            label: "Borrar", danger: true,
            action: () => {
                if (!window.confirm(`¿Borrar el emprendimiento ${item.nombre}?`)) return;
                publicar(leerPublicados().filter((actual) => actual.id !== item.id));
                renderizar();
            }
        }])));
        pendientes.forEach((item) => listaSolicitudes.append(itemLista(item, item.nombre, [
            { label: "Aprobar", action: () => {
                const actuales = leerPublicados();
                publicar([...actuales, { ...item, id: `solicitud-${item.id}` }]);
                window.EcoRutaAlmacen.guardar("ecoruta:solicitudes", solicitudes().filter((actual) => actual.id !== item.id));
                renderizar();
            } },
            { label: "Rechazar", danger: true, action: () => {
                window.EcoRutaAlmacen.guardar("ecoruta:solicitudes", solicitudes().filter((actual) => actual.id !== item.id));
                renderizar();
            } }
        ])));
        recibidos.forEach((item) => listaMensajes.append(itemLista(item, item.asunto || "Mensaje", [])));
    }

    const form = document.getElementById("form-nuevo-emprendimiento");
    form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        const record = { ...data, id: globalThis.crypto?.randomUUID?.() || String(Date.now()) };
        const actuales = leerPublicados();
        publicar([...actuales, record]);
        form.reset();
        document.getElementById("aviso-nuevo").textContent = `Se creó “${record.nombre}”.`;
        renderizar();
    });
    renderizar();
});
