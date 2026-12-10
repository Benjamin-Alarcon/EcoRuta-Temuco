# EcoRuta Temuco

Guía web para explorar rutas y destinos de La Araucanía, consultar el clima y descubrir emprendimientos locales. Proyecto de Desarrollo de Frontend del equipo **WayLabs**.

## Versiones públicas

| Versión | Qué se puede hacer |
| --- | --- |
| [Sitio estático](https://benjamin-alarcon.github.io/EcoRuta-Temuco/) | Navegar por el sitio original en HTML, CSS y JavaScript. |
| [Aplicación React](https://benjamin-alarcon.github.io/EcoRuta-Temuco/aplicacion/) | Explorar el catálogo de rutas, abrir sus detalles, consultar el clima y buscar destinos. |

GitHub Pages no ejecuta JSON Server. Los formularios, mensajes, solicitudes y gestión de emprendimientos requieren la aplicación y la API en local.

## Ejecutar en local

Necesitas Node.js y npm. Usa una versión de Node compatible con Vite 8 (por ejemplo, Node 22.12 o posterior dentro de la rama 22).

Desde la raíz del repositorio, abre dos terminales:

**Terminal 1: API propia**

```bash
cd app
npm ci
npm run api
```

**Terminal 2: aplicación React**

```bash
cd app
npm run dev
```

Abre [la aplicación local](http://localhost:5173/). La API escucha en [el puerto 3001](http://localhost:3001/). Para probar la gestión, abre [Administración](http://localhost:5173/#/administracion). Las operaciones de escritura modifican `app/db.json`; usa datos de prueba en una copia de trabajo.

## APIs y decisiones técnicas

| Servicio | Uso |
| --- | --- |
| JSON Server | API local para rutas, emprendimientos, mensajes y solicitudes. En local el catálogo se lee de esta API. |
| [Open-Meteo](https://open-meteo.com/) | Temperatura, viento y estado del cielo a partir de las coordenadas de la ruta. |
| [Nominatim de OpenStreetMap](https://nominatim.org/) | Referencia de ubicación en Inicio y búsqueda de destinos, con atribución a OpenStreetMap. |

El build de React incluye solo los campos públicos del catálogo de rutas de `app/db.json`, por eso las rutas aparecen en GitHub Pages sin levantar la API local. El clima y las ubicaciones se consultan desde el navegador; los datos de contacto y administración no se empaquetan en el catálogo. React Router usa rutas con `#` para que se puedan recargar las vistas internas en Pages.

## Compilar y comprobar

Desde la raíz del repositorio, en una copia limpia del commit que quieras comprobar:

```bash
cd app
npm ci
npm run lint
npm run build
git status --short -- ../aplicacion
```

Vite genera la salida en `aplicacion/`. Si el último comando muestra cambios, revisa el diff. Los saltos de línea de Windows y Linux pueden producir una diferencia en el HTML aunque su contenido sea el mismo. Antes de publicar un cambio, comprueba también en Pages que la app abre, carga las dos APIs externas y permite recargar un detalle de ruta con JSON Server apagado.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html`, `html/`, `css/`, `script/`, `img/` | Sitio estático y recursos compartidos. |
| `app/` | Código fuente de React, configuración de Vite y datos locales. |
| `aplicacion/` | Archivos compilados de React que sirve GitHub Pages. |

## Equipo y roles de la entrega

| Integrante | Rol |
| --- | --- |
| Lucas Martínez | Scrum Master |
| Nicolás Calderón | Product Owner |
| Benjamín Alarcón | QA / Tester |
| Lucas Villegas | Developer |
| Elías Cayuqueo | Developer |
| Piero Soto | Developer |

Seguimiento: [Tablero de WayLabs en Trello](https://trello.com/b/8YY1WvZx/ecoruta) · [Historial de pull requests](https://github.com/Benjamin-Alarcon/EcoRuta-Temuco/pulls?q=is%3Apr+is%3Amerged)

## Anexo técnico

<details>
<summary>Contrato de la API local</summary>

La URL base se configura en `app/src/api.js`. El servidor genera los identificadores de los recursos; las escrituras se guardan en `app/db.json`.

### Recursos y modelos

#### `rutas`

| Campo         | Tipo    | Notas                                                             |
| ------------- | ------- | ----------------------------------------------------------------- |
| `id`          | number  | Lo genera el servidor.                                            |
| `nombre`      | string  | Obligatorio.                                                      |
| `imagen`      | string  | Obligatorio. Ruta relativa al sitio estático, con prefijo `img/`. |
| `alt`         | string  | Obligatorio. Texto alternativo de la imagen.                      |
| `distanciaKm` | number  | Obligatorio, mayor que 0.                                         |
| `dificultad`  | string  | Obligatorio: `baja`, `media` o `alta`.                            |
| `accesible`   | boolean | Obligatorio.                                                      |
| `descripcion` | string  | Opcional.                                                         |

Ejemplo:

```json
{
  "id": 1,
  "nombre": "Cerro Ñielol",
  "imagen": "img/cerro-nielol.jpg",
  "alt": "Bosque nativo, mirador y postal desde el cerro ñielol",
  "distanciaKm": 4.5,
  "dificultad": "baja",
  "accesible": true,
  "descripcion": "Sendero corto en el cerro"
}
```

#### `emprendimientos`

| Campo          | Tipo   | Notas                                                                       |
| -------------- | ------ | --------------------------------------------------------------------------- |
| `id`           | number | Lo genera el servidor.                                                      |
| `nombre`       | string | Obligatorio.                                                                |
| `correo`       | string | Obligatorio.                                                                |
| `descripcion`  | string | Obligatorio.                                                                |
| `numero`       | number | Obligatorio.                                                                |
| `solicitudKey` | string | Opcional. Clave única de la solicitud que originó una publicación aprobada. |

Ejemplo:

```json
{
  "id": 1,
  "nombre": "Turismo Sur",
  "correo": "turismosur@gmail.com",
  "descripcion": "Empresa de turismo",
  "numero": 978123428
}
```

Al crear un emprendimiento, el frontend envía `nombre`, `correo`, `descripcion` y `numero`. No envía `id`; lo genera el servidor.

#### `mensajes`

| Campo       | Tipo   | Notas                                                    |
| ----------- | ------ | -------------------------------------------------------- |
| `id`        | number | Lo genera el servidor.                                   |
| `nombre`    | string | Obligatorio.                                             |
| `correo`    | string | Obligatorio.                                             |
| `asunto`    | string | Obligatorio.                                             |
| `contenido` | string | Obligatorio.                                             |
| `fecha`     | string | Fecha y hora en formato ISO 8601; la genera el frontend. |

Ejemplo:

```json
{
  "id": 1,
  "nombre": "Ana Pérez",
  "correo": "ana@example.com",
  "asunto": "Consulta por tours",
  "contenido": "¿Aceptan mascotas?",
  "fecha": "2026-11-20T10:00:00"
}
```

Al crear un mensaje, el frontend envía `nombre`, `correo`, `asunto`, `contenido` y `fecha`. No envía `id`; lo genera el servidor.

#### `solicitudesEmprendimiento`

Las propuestas recibidas desde el formulario de `/contacto` quedan pendientes en esta colección. No aparecen en el catálogo público hasta que se aprueban desde `/administracion`.

| Campo         | Tipo   | Notas                                         |
| ------------- | ------ | --------------------------------------------- |
| `id`          | number | Lo genera el servidor.                        |
| `nombre`      | string | Nombre del emprendimiento o responsable.      |
| `correo`      | string | Correo de contacto.                           |
| `descripcion` | string | Descripción del emprendimiento.               |
| `numero`      | string | Teléfono de contacto; se conserva como texto. |
| `fecha`       | string | Fecha y hora ISO 8601; la genera el frontend. |

Cada propuesta recibe una `solicitudKey` única al enviarse. Al aprobar, Administración comprueba si ya existe un emprendimiento con esa clave; si no existe, publica la propuesta y registra el vínculo. Luego elimina la solicitud pendiente. Si el borrado falla y se reintenta, el vínculo evita crear un duplicado sin confundir solicitudes distintas que tengan el mismo `id` generado por json-server. Las solicitudes antiguas sin clave reciben una antes de procesarse. Rechazar elimina la solicitud sin publicarla.

### Endpoints de la API propia

| Método | Endpoint                         | Envía el frontend                                                          | Responde la API                   | Código    | Vista o componente                                              |
| ------ | -------------------------------- | -------------------------------------------------------------------------- | --------------------------------- | --------- | --------------------------------------------------------------- |
| GET    | `/rutas`                         | Nada                                                                       | Arreglo de rutas                  | 200       | `Inicio.jsx`, `Rutas.jsx`                                       |
| GET    | `/rutas/:id`                     | Nada                                                                       | Una ruta                          | 200 o 404 | `DetalleRuta.jsx`                                               |
| GET    | `/emprendimientos`               | Nada                                                                       | Arreglo de emprendimientos        | 200       | `Emprendimientos.jsx`, `GestionEmprendimientos.jsx`             |
| POST   | `/emprendimientos`               | `nombre`, `correo`, `descripcion`, `numero` y opcionalmente `solicitudKey` | Emprendimiento creado con su `id` | 201       | `FormularioEmprendimiento.jsx`, `SolicitudesEmprendimiento.jsx` |
| DELETE | `/emprendimientos/:id`           | Nada                                                                       | `{}`                              | 200 o 404 | `GestionEmprendimientos.jsx`                                    |
| GET    | `/mensajes`                      | Nada                                                                       | Arreglo de mensajes               | 200       | `ListaMensajes.jsx` en Administración                           |
| POST | `/mensajes` | `nombre`, `correo`, `asunto`, `contenido`, `fecha` | Mensaje creado con su `id` | 201 | `Contacto.jsx` |
| GET    | `/solicitudesEmprendimiento`     | Nada                                                                       | Arreglo de solicitudes            | 200       | `SolicitudesEmprendimiento.jsx`                                 |
| POST | `/solicitudesEmprendimiento` | `nombre`, `correo`, `descripcion`, `numero`, `solicitudKey`, `fecha` | Solicitud creada con su `id` | 201 | `Contacto.jsx` |
| PATCH  | `/solicitudesEmprendimiento/:id` | `solicitudKey`                                                             | Solicitud actualizada             | 200       | `SolicitudesEmprendimiento.jsx` (solicitudes antiguas)          |
| DELETE | `/solicitudesEmprendimiento/:id` | Nada                                                                       | `{}`                              | 200 o 404 | `SolicitudesEmprendimiento.jsx`                                 |

Las lecturas usan `fetch` dentro de `useEffect` con `API_URL`. No se implementó
`DELETE /mensajes` porque el contrato no lo define. Tampoco se usan los recursos
`resenas` ni campos como `rutaId`, `autor` o `nota`, que aparecen en el ejemplo del
laboratorio pero no pertenecen a este proyecto.

</details>

<details>
<summary>Evidencia de despliegue de Semana 5</summary>

- [PR #2](https://github.com/Benjamin-Alarcon/EcoRuta-Temuco/pull/2): trasladó
  `index.html` a la raíz y ajustó las rutas relativas.
- [PR #3](https://github.com/Benjamin-Alarcon/EcoRuta-Temuco/pull/3): incorporó
  la URL pública de GitHub Pages al README.
- [PR #4](https://github.com/Benjamin-Alarcon/EcoRuta-Temuco/pull/4) y
  [PR #6](https://github.com/Benjamin-Alarcon/EcoRuta-Temuco/pull/6): quitaron
  el índice duplicado y corrigieron enlaces de navegación del sitio estático.

</details>
