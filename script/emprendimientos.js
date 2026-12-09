const fotosEmprendimientos = {
    "yovana-morales": { archivo: "tejido-referencial.webp", pie: "Imagen referencial de tejido mapuche." },
    "tain-pewman": { archivo: "tainpewman.webp" },
    "la-rueka": { archivo: "la-rueca.webp" }
};

document.addEventListener("DOMContentLoaded", () => {
    const listado = document.getElementById("lista-emprendimientos");
    const contador = document.getElementById("contador-emprendimientos");
    if (!listado || !contador) return;
    const iniciales = window.ECORUTA_DATOS?.emprendimientos || [];
    const elementos = window.EcoRutaAlmacen.leer("ecoruta:publicados", iniciales);
    contador.textContent = `${elementos.length} ${elementos.length === 1 ? "emprendimiento" : "emprendimientos"}`;
    if (!elementos.length) {
        const empty = document.createElement("p");
        empty.className = "estado-vacio";
        empty.textContent = "Todavía no hay emprendimientos publicados.";
        listado.append(empty);
        return;
    }
    elementos.forEach((emprendimiento) => {
        const card = document.createElement("article");
        card.className = "tarjeta tarjeta-emprendimiento";
        const foto = Object.hasOwn(fotosEmprendimientos, emprendimiento.id)
            ? fotosEmprendimientos[emprendimiento.id]
            : null;
        if (foto) {
            const figura = document.createElement("figure");
            figura.className = "tarjeta-emprendimiento-foto";
            const imagen = document.createElement("img");
            imagen.src = "../recursos/ecoruta/imagenes/" + foto.archivo;
            imagen.alt = "";
            imagen.loading = "lazy";
            figura.append(imagen);
            if (foto.pie) {
                const pie = document.createElement("figcaption");
                pie.textContent = foto.pie;
                figura.append(pie);
            }
            card.append(figura);
        }
        const body = document.createElement("div");
        body.className = "tarjeta-cuerpo";
        const title = document.createElement("h2");
        title.textContent = emprendimiento.nombre;
        const description = document.createElement("p");
        description.textContent = emprendimiento.descripcion;
        const details = document.createElement("dl");
        details.className = "ficha";
        const emailTitle = document.createElement("dt"); emailTitle.textContent = "Correo:";
        const email = document.createElement("dd");
        const mail = document.createElement("a"); mail.href = `mailto:${emprendimiento.correo}`; mail.textContent = emprendimiento.correo;
        email.append(mail);
        const phoneTitle = document.createElement("dt"); phoneTitle.textContent = "Número:";
        const phone = document.createElement("dd"); phone.textContent = emprendimiento.numero;
        details.append(emailTitle, email, phoneTitle, phone);
        body.append(title, description, details);
        card.append(body);
        listado.append(card);
    });
});
