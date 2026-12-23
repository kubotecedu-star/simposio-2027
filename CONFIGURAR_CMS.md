# Configurar el panel privado del IV Simposio 2027

## Lo que incluye esta entrega
- Se conserva el portal público y sus estilos originales.
- Se retiró el editor anterior que pedía un Personal Access Token de GitHub en el navegador.
- Se añadió la base de Decap CMS con backend `turbo-github`, que delega autenticación y acceso al repositorio en Decap Turbo.
- Se añadieron modelos de edición para las 13 secciones, con campos de texto, listas repetibles, fechas, enlaces e imágenes.

## Paso imprescindible para activar el acceso seguro
GitHub Pages no autentica administradores. Decap Turbo proporciona el servidor de autenticación y proxy para GitHub.

1. Entra en https://turbo.decapcms.org/ y crea una organización/cuenta.
2. En Decap Turbo, conecta GitHub e instala la aplicación de Decap Turbo sobre el repositorio `kubotecedu-star/IV_Simposio_2027_GitHub_Pages_publico`.
3. Crea un sitio con estos datos:
   - Repositorio: `kubotecedu-star/IV_Simposio_2027_GitHub_Pages_publico`
   - Rama: `main`
   - Ruta de configuración: `admin/config.yml`
   - URL de administración: la URL pública del portal seguida de `/admin/`
4. Copia el **Site ID** que Decap Turbo muestra para ese sitio y reemplaza `REEMPLAZAR_CON_SITE_ID_DE_DECAP_TURBO` en `admin/config.yml`.
5. Sube los cambios a GitHub (rama `main`) y espera el despliegue de GitHub Pages.
6. Abre `/admin/` en el dominio publicado e inicia sesión mediante Decap.

La documentación oficial confirma que Decap Turbo requiere crear una organización, conectar el proveedor Git y crear un sitio; la configuración necesita el Site ID y la URL exacta de administración:
https://decapcms.org/docs/turbo-getting-started/

## IMPORTANTE: integración con el contenido público
Los modelos `content/*.json` son la estructura de edición inicial. **En esta entrega todavía no están conectados a las plantillas HTML/JS del portal público.** Por tanto, no publiques cambios de esos JSON esperando que ya modifiquen las páginas visibles. La siguiente fase técnica es adaptar las 13 páginas para leer estos archivos y mapear cada campo al diseño existente. Se mantiene intacto el portal público mientras no se complete esa integración.

No hay usuario/contraseña preconfigurados y no se almacena ningún secreto en el frontend. No pegues tokens de GitHub en archivos HTML, JavaScript ni en el panel.
