# Nombre del Proyecto / Estudio

EcoRuta Temuco / Waylabs

## Integrantes y roles (Sprint actual)

| Nombre           | Rol ágil      |
| ---------------- | ------------- |
| Lucas Martinez   | Scrum Master  |
| Nicolás Calderón | Product Owner |
| Benjamín Alarcón | QA/Tester     |
| Lucas Villegas   | Developer     |
| Elias Cayuqueo   | Developer     |
| Piero Soto       | Developer     |

## Descripción breve

> Sitio Web adaptado para dispositivos moviles y sobremesa con el fin de ayudar a los turistas en su visita a la Región de La Araucania, ofreciendo rutas, puntos de interes, actividades al aire libre y dando a conocer emprendimientos sustentables por la IX Región.

## Tecnologías utilizadas

- HTML5 / CSS3
- JavaScript / JSX con React 19 y Vite 8
- React Router para las rutas del sitio
- json-server 0.17.4 como API propia local
- Open-Meteo como API pública del clima

## Cómo ejecutar el proyecto

Desde la raíz del repositorio:

```bash
cd app
npm install
```

En una terminal, dentro de `app`, levantar la API:

```bash
npm run api
```

En otra terminal, también dentro de `app`, levantar la aplicación:

```bash
npm run dev
```

La aplicación queda en `http://localhost:5173` y la API en `http://localhost:3001`.
También puede usarse `npm ci` en lugar de `npm install` si se respeta el lockfile.

## Estado del proyecto

- Sprint actual: Sprint 3 (Laboratorio 06 · integración de la aplicación con la API propia)
- Última actualización: 7/12/2026

## Tablero Kanban

Enlace al tablero: https://trello.com/invite/b/6a7e001cb03b372969548e75/ATTI488fd198bc13e40aa1591f922210981411B034AB/ecoruta

## Estructura de carpetas

```text
EcoRuta-Temuco/
├── .github/       # Plantilla para reportar hallazgos de QA
├── index.html     # Portada del sitio estático
├── html/          # Páginas internas del sitio estático
├── css/           # Hojas de estilo del sitio estático
├── script/        # JavaScript del sitio estático
├── img/           # Imágenes del sitio estático
├── app/           # Código fuente de la aplicación React
├── aplicacion/    # Versión compilada de React para GitHub Pages
└── README.md      # Documentación del proyecto
```

Para archivos nuevos del sitio estático, usamos minúsculas, sin espacios ni
tildes y con guiones entre palabras, como `img/cerro-nielol.jpg`. Las rutas
relativas respetan el nombre exacto de cada archivo existente.

### Evidencia del laboratorio de Semana 5

- [PR #2](https://github.com/Benjamin-Alarcon/EcoRuta-Temuco/pull/2): trasladó
  `index.html` a la raíz y ajustó las rutas relativas.
- [PR #3](https://github.com/Benjamin-Alarcon/EcoRuta-Temuco/pull/3): incorporó
  la URL pública de GitHub Pages al README.
- [PR #4](https://github.com/Benjamin-Alarcon/EcoRuta-Temuco/pull/4) y
  [PR #6](https://github.com/Benjamin-Alarcon/EcoRuta-Temuco/pull/6): quitaron
  el índice duplicado y corrigieron enlaces de navegación del sitio estático.

## Enlace de despliegue

[Aplicación React (GitHub Pages)](https://benjamin-alarcon.github.io/EcoRuta-Temuco/aplicacion/)

## Contrato de API

La API propia se levanta desde `app` con el script `api` definido en `app/package.json`
(usa `json-server@0.17.4` con `--watch db.json --port 3001`):

```bash
cd app
npm run api
```

La API queda disponible en `http://localhost:3001`. Las operaciones de escritura
modifican `app/db.json`, así que conviene respaldar ese archivo antes de probar
`POST` o `DELETE`. El frontend obtiene la URL base desde `app/src/api.js`
(`API_URL`); no la escribe directamente en las vistas.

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
| POST | /mensajes | nombre, correo, asunto, contenido, fecha | Mensaje creado con su id | 201 | Contacto.jsx |     
| GET    | `/solicitudesEmprendimiento`     | Nada                                                                       | Arreglo de solicitudes            | 200       | `SolicitudesEmprendimiento.jsx`                                 |
| POST | /solicitudesEmprendimiento | nombre, correo, descripcion, numero, solicitudKey, fecha | Solicitud creada con su id | 201 | Contacto.jsx|
| PATCH  | `/solicitudesEmprendimiento/:id` | `solicitudKey`                                                             | Solicitud actualizada             | 200       | `SolicitudesEmprendimiento.jsx` (solicitudes antiguas)          |
| DELETE | `/solicitudesEmprendimiento/:id` | Nada                                                                       | `{}`                              | 200 o 404 | `SolicitudesEmprendimiento.jsx`                                 |

Las lecturas usan `fetch` dentro de `useEffect` con `API_URL`. No se implementó
`DELETE /mensajes` porque el contrato no lo define. Tampoco se usan los recursos
`resenas` ni campos como `rutaId`, `autor` o `nota`, que aparecen en el ejemplo del
laboratorio pero no pertenecen a este proyecto.

### Estado real de implementación

- Los encargos A, B, C, D y E quedaron fusionados en `main` mediante los PR #31,
  #32, #33, #34 y #35.
- `AdministracionEmprendimientos.jsx` integra el formulario y la gestión de
  emprendimientos. Al crear uno, `onCreado` incrementa un estado que recarga el
  listado;`/administracion` (accesible ingresando directamente a `/#/administracion` en el navegador) muestra los mensajes y permite revisar, aprobar o rechazar propuestas de emprendimiento.
- `/contacto` permite elegir entre enviar un mensaje (`POST /mensajes`) y proponer
  un emprendimiento (`POST /solicitudesEmprendimiento`). `/administracion` muestra
  los mensajes y permite revisar, aprobar o rechazar propuestas.
- `app/db.json` conserva los datos originales; las pruebas de escritura se hacen
  con respaldo y restauración.

### API pública externa

El proyecto consulta la API de clima **Open-Meteo**:

- Endpoint: `https://api.open-meteo.com/v1/forecast`
- Parámetros: `latitude`, `longitude`, `current=temperature_2m,wind_speed_10m,weather_code` y `timezone=America/Santiago`.
- Muestra temperatura, viento, condición del cielo y un aviso en las tarjetas del catálogo estático y en las tarjetas de Inicio y Rutas de React. En React se agrupan las cinco coordenadas en una consulta y se reutiliza la respuesta durante 15 minutos.
- En local, React carga las rutas desde JSON Server. Al ejecutar `npm run build`, Vite incluye solo los campos públicos del catálogo de rutas de `app/db.json` para que Inicio, Rutas y el detalle estén disponibles en GitHub Pages, sin JSON Server. El clima se consulta desde el navegador y, si Open-Meteo no responde, las tarjetas siguen disponibles con un mensaje.

### API externa de mapas (OpenStreetMap / Nominatim)

- Servicio: geocodificación de Nominatim (OpenStreetMap). No es la API del clima.
- Vista elegida: `Destinos`, sección "Lugares en OpenStreetMap" del componente `PuntosInteresOSM`.
- Uso: en **Inicio**, la aplicación consulta automáticamente las coordenadas de Cerro Ñielol al cargar la vista; en **Destinos** (sección "Lugares en OpenStreetMap" de `PuntosInteresOSM`), la persona elige uno de los destinos públicos de EcoRuta y pulsa «Buscar ubicación» (cambiar la selección o cargar la vista no consulta el servicio hasta pulsar el botón).
- Endpoint por defecto: `https://nominatim.openstreetmap.org/search`; el proveedor compatible se cambia con `VITE_NOMINATIM_URL` en `app/.env.local`.
- Parámetros: `format=jsonv2`, `countrycodes=cl`, `q=<destino>, Región de La Araucanía, Chile` y `limit=10`.
- No requiere clave ni token. La respuesta incluye `display_name`, `lat`, `lon`, `osm_type`, `osm_id` y `name`.
- Los resultados se guardan por destino mientras la aplicación está abierta y se reutilizan al repetir la búsqueda. Las solicitudes se espacian al menos 1,1 segundos para respetar el máximo de una solicitud por segundo.
- Los datos se muestran con la atribución `© OpenStreetMap contributors`, enlazada a `https://www.openstreetmap.org/copyright`, y bajo licencia ODbL.
- La búsqueda externa no depende del servidor json; en **Destinos** solo se ejecuta después de pulsar el botón (en **Inicio**, la consulta de Cerro Ñielol se inicia automáticamente al cargar).

Prueba realizada desde el navegador (consola de la app local con Vite en marcha): la petición devolvió **HTTP 200**, sin errores de CORS (`Access-Control-Allow-Origin: *`), y el `fetch` pudo leer el JSON con 3 resultados:

```js
fetch(
  "https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=cl&q=Cerro%20%C3%91ielol%2C%20Temuco&limit=3",
)
  .then((respuesta) => respuesta.json())
  .then((datos) => console.log(datos))
  .catch((error) => console.error(error));
```

| `display_name`                                                                                                | `lat`       | `lon`       |
| ------------------------------------------------------------------------------------------------------------- | ----------- | ----------- |
| Cerro Ñielol, Hacienda Las Mariposas 2, Temuco, Provincia de Cautín, Región de la Araucanía, 4780764, Chile   | -38.6998788 | -72.5515808 |
| Cerro Ñielol, Condominio Las Mariposas 3, Temuco, Provincia de Cautín, Región de la Araucanía, 4780764, Chile | -38.6978954 | -72.5488937 |
| Cerro Ñielol, Hacienda Las Mariposas 1, Temuco, Provincia de Cautín, Región de la Araucanía, 4780764, Chile   | -38.6988077 | -72.5499259 |

Prueba de falla: se bloqueó **solo** `nominatim.openstreetmap.org` en Chrome con `--host-resolver-rules="MAP nominatim.openstreetmap.org 127.0.0.1"`, sin detener Vite ni la API local. La vista `#/destinos` sigue visible con encabezado, título, texto y pie de página; dentro de su sección aparece:

```html
<p class="lista estado error" role="alert">
  No se pudieron cargar los lugares de OpenStreetMap.
</p>
```

No se renderizan tarjetas (`tarjeta-osm`) y las demás vistas no se ven afectadas. El error queda confinado al componente, no rompe la página.

Verificación adicional en Chrome controlado por CDP, ya en la rama de corrección:

- Al cargar `#/destinos` hay **0 peticiones** a Nominatim: la consulta solo ocurre al pulsar «Buscar ubicación».
- Búsqueda normal de «Cerro Ñielol»: **1 petición**, **HTTP 200**, 4 tarjetas con nombre y enlace a `https://www.openstreetmap.org/...`, atribución «Datos © OpenStreetMap contributors, disponibles bajo licencia ODbL» visible y 0 mensajes de CORS en consola.
- Repetir la misma búsqueda: **0 peticiones nuevas**; se reutilizan los 4 resultados en caché.
- Sin coincidencias (respuesta `[]` simulada con CDP): aparece «No se encontraron lugares para Parque Nacional Huerquehue.» y no hay tarjetas.
- Con solo `nominatim.openstreetmap.org` bloqueado desde CDP: se mantienen el encabezado, `<h1>Destinos</h1>` y el pie; dentro de la sección aparece el aviso de error y no se renderizan tarjetas.
- Tras desbloquear Nominatim y detener json-server (puerto 3001 sin escucha), la búsqueda de «Volcán Villarrica» devolvió **HTTP 200** y 1 resultado, sin errores de CORS. La búsqueda externa no depende de la API local.
- `npm run lint` y `npm run build` terminan correctamente.
