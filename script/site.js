document.addEventListener("DOMContentLoaded", () => {
    const botonMenu = document.getElementById("menu-boton");
    const listaMenu = document.getElementById("nav-lista");
    const contenido = document.getElementById("contenido-principal");
    const saltoContenido = document.querySelector(".salto-contenido");

    if (saltoContenido && contenido) {
        saltoContenido.addEventListener("click", (evento) => {
            evento.preventDefault();
            contenido.focus();
            contenido.scrollIntoView();
        });
    }

    function cerrarMenu() {
        if (!botonMenu || !listaMenu) return;
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");
        listaMenu.classList.remove("menu-abierto");
    }

    if (botonMenu && listaMenu) {
        botonMenu.addEventListener("click", () => {
            const abierto = botonMenu.getAttribute("aria-expanded") === "true";
            botonMenu.setAttribute("aria-expanded", String(!abierto));
            botonMenu.setAttribute("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
            listaMenu.classList.toggle("menu-abierto", !abierto);
        });

        listaMenu.addEventListener("click", (evento) => {
            if (evento.target.closest("a")) {
                cerrarMenu();
                if (contenido) contenido.focus();
            }
        });

        document.addEventListener("keydown", (evento) => {
            if (evento.key === "Escape" && botonMenu.getAttribute("aria-expanded") === "true") {
                cerrarMenu();
                botonMenu.focus();
            }
        });
    }

    const rutaActual = location.pathname.endsWith("/")
        ? `${location.pathname}index.html`
        : location.pathname;
    document.querySelectorAll("#nav-lista a").forEach((enlace) => {
        const destino = new URL(enlace.href, location.href);
        const rutaDestino = destino.pathname.endsWith("/")
            ? `${destino.pathname}index.html`
            : destino.pathname;
        if (rutaDestino === rutaActual) {
            enlace.classList.add("activo");
            enlace.setAttribute("aria-current", "page");
        }
    });
});
