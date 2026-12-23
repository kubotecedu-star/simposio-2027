# IV Simposio 2027 — Sitio público

Este repositorio contiene la versión pública del sitio web del IV Simposio de Filosofía de la Tecnología y Ética de la Inteligencia Artificial.

## Publicar con GitHub Pages

1. Crea un repositorio en GitHub llamado, por ejemplo, `iv-simposio-2027`.
2. Para GitHub Free, configura el repositorio como **Public**.
3. Sube el contenido de esta carpeta a la **raíz** del repositorio. No subas la carpeta contenedora `IV_Simposio_2027_GitHub_Pages_publico`, sino todos los archivos y carpetas que contiene.
4. En el repositorio, abre **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. En **Branch**, selecciona `main` y la carpeta `/(root)`; pulsa **Save**.
7. Cuando termine la publicación, GitHub mostrará la dirección pública del sitio en esa misma sección.

El archivo raíz `index.html` redirige a `01-inicio/index.html`. Las rutas de las secciones y los recursos se han mantenido relativas para que funcionen tanto en local como bajo la ruta de un proyecto de GitHub Pages.

## Estructura

Cada sección tiene su propio `index.html`, su hoja CSS y su JavaScript:

- `01-inicio/`
- `02-conmemoracion/`
- `03-el-simposio/`
- `04-ejes-tematicos/`
- `05-programacion/`
- `06-convocatoria/`
- `07-inscripcion/`
- `08-cronograma/`
- `09-organizacion/`
- `10-ponentes-conferencistas/`
- `11-guia-turistica/`
- `12-rutas-transporte/`
- `13-contacto/`
- `assets/` — recursos gráficos compartidos.

## Importante: panel de administración

Esta carpeta es únicamente el **sitio público**. El panel local de edición no se incluye deliberadamente: usa permisos del navegador para editar archivos del computador y no es un sistema de autenticación ni puede guardar cambios en el servidor de GitHub Pages. No publiques el panel local como si fuera un área privada: GitHub Pages publica los archivos del sitio en Internet.

Para tener edición en línea más adelante habrá que integrar un CMS o un servicio de administración con autenticación y escritura controlada al repositorio. Esto puede diseñarse sin una base de datos tradicional, pero sí requiere un mecanismo seguro de autenticación.
