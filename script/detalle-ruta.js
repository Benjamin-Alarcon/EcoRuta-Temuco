const rutasEstaticas = {
    1: { nombre: "Cerro Ñielol", imagen: "cerro-nielol.webp", alt: "Bosque nativo, mirador y postal desde el Cerro Ñielol", descripcion: "Sendero interpretativo con bosque nativo y mirador hacia Temuco. Ideal para caminatas cortas en familia.", distancia: "4.5 km", dificultad: "baja", accesible: true },
    2: { nombre: "Parque Nacional Huerquehue", imagen: "llaima-volcano-642125.webp", alt: "Volcán y bosque de la zona andina", descripcion: "Ruta Los Lagos, con lagunas andinas y bosques de araucarias. Uno de los senderos clásicos de La Araucanía.", distancia: "12 km", dificultad: "media", accesible: true },
    3: { nombre: "Parque Nacional Conguillío", imagen: "familia-camping.webp", alt: "Bosque y camping en la precordillera", descripcion: "Sendero Sierra Nevada entre escoriales volcánicos y bosques de araucaria, con vistas al volcán Llaima.", distancia: "8 km", dificultad: "alta", accesible: true },
    4: { nombre: "Volcán Villarrica", imagen: "volcan-villarrica-ascenso.webp", alt: "Personas haciendo cumbre en el volcán Villarrica", descripcion: "Ascenso al cráter por la ruta Rucapillán. Exige buena condición física y equipo técnico para nieve y hielo.", distancia: "12 km", dificultad: "alta", accesible: false },
    5: { nombre: "Nevados de Sollipulli", imagen: "nevados-sollipulli.webp", alt: "Glaciar dentro de la caldera de los Nevados de Sollipulli", descripcion: "Sendero exigente de alta montaña en Melipeuco, con vistas a la caldera y al glaciar del volcán Sollipulli.", distancia: "10.8 km", dificultad: "alta", accesible: true }
};

document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("detalle-contenido");
    const id = new URLSearchParams(location.search).get("id");
    const ruta = rutasEstaticas[id];
    if (!ruta) {
        contenedor.innerHTML = '<p class="detalle-aviso" role="status">Ruta no encontrada</p><a href="rutas.html" class="boton">Volver a rutas</a>';
        document.title = "Ruta no encontrada | EcoRuta Temuco";
        return;
    }
    document.title = `${ruta.nombre} | EcoRuta Temuco`;
    const section = document.createElement("section");
    section.className = "detalle-contenido";
    const imageWrap = document.createElement("div");
    imageWrap.className = "detalle-imagen-destacada";
    const image = document.createElement("img");
    image.src = `../recursos/ecoruta/imagenes/${ruta.imagen}`;
    image.alt = ruta.alt;
    imageWrap.append(image);
    const title = document.createElement("h1");
    title.className = "detalle-titulo";
    title.textContent = ruta.nombre;
    const description = document.createElement("p");
    description.className = "detalle-descripcion";
    description.textContent = ruta.descripcion;
    const data = document.createElement("dl");
    data.className = "detalle-datos";
    [["Distancia", ruta.distancia], ["Dificultad", ruta.dificultad], ["Accesibilidad", ruta.accesible ? "Accesible" : "No accesible"]].forEach(([term, value]) => {
        const dt = document.createElement("dt"); dt.textContent = term;
        const dd = document.createElement("dd"); dd.textContent = value;
        data.append(dt, dd);
    });
    const back = document.createElement("a");
    back.href = "rutas.html";
    back.className = "boton";
    back.textContent = "Volver a rutas";
    section.append(imageWrap, title, description, data, back);
    contenedor.replaceChildren(section);
});
