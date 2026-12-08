window.ECORUTA_DATOS = {
    emprendimientos: [
        {
            id: "yovana-morales",
            nombre: "Textilería Yovana Morales Huenchuman",
            correo: "ejemplo1@ejemplo.cl",
            descripcion: "Prendas y artículos decorativos en lana de oveja teñida con productos naturales. Cuenta con el Sello Manos Campesinas de INDAP.",
            numero: "900000001"
        },
        {
            id: "tain-pewman",
            nombre: "Cooperativa Taiñ Pewman",
            correo: "ejemplo2@ejemplo.cl",
            descripcion: "Agrupación de artesanas textiles de Toltén que trabaja el telar y los tintes naturales, comercializando sus creaciones de forma colectiva.",
            numero: "900000002"
        },
        {
            id: "la-rueka",
            nombre: "La Rueka Gestión Creativa",
            correo: "ejemplo3@ejemplo.cl",
            descripcion: "Agrupación que acompaña a mujeres artesanas del textil de Pucón, Villarrica y Loncoche con formación, catálogos y difusión de sus obras.",
            numero: "900000003"
        }
    ]
};

window.EcoRutaAlmacen = {
    leer(clave, valorInicial) {
        try {
            const dato = localStorage.getItem(clave);
            return dato === null ? valorInicial : JSON.parse(dato);
        } catch {
            return valorInicial;
        }
    },
    guardar(clave, dato) {
        localStorage.setItem(clave, JSON.stringify(dato));
    }
};
