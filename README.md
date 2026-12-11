# Panel Técnico - Gestor Diario

Panel local (HTML + CSS + JS, sin dependencias) con enlaces, gestor de actuaciones por trimestre y notas.

## Uso

Abre `index.html` en el navegador. Todos los datos se guardan en el `localStorage` del navegador; nada se envía a ningún servidor.

## Tus datos

El repositorio solo contiene datos de ejemplo.

- **Copia de seguridad:** `💾 Backup` descarga un `.json` con enlaces, notas y actuaciones. `📂 Cargar` lo restaura. Esos archivos están en `.gitignore`: no los subas.
- **Color de cada enlace:** al editar o crear un enlace puedes elegir su color de resaltado (o dejar el de la categoría).
- **Enlaces por defecto:** si sirves la carpeta por HTTP (por ejemplo `python -m http.server`), el panel lee `data/links.json` (ignorado por git) y, si no existe, `data/links.example.json`. Con `file://` el navegador bloquea esa lectura; usa entonces `Cargar`.
- **Datos del informe impreso:** `⚙️ Herramientas > 👤 Datos del informe` (nombre, unidad y localidad).

## Buscador y resumen del día

- **Ctrl+K** (o el botón de la barra superior) abre el buscador: tareas, actuaciones del año, enlaces y notas de los apartados que tengas visibles. Con texto escrito, la primera acción es crear una tarea con él.
- **Enlaces destacados:** el menú ⋯ de un enlace permite «Destacar» (tinte y punto pulsante con el color del enlace, sin moverlo de sitio; el resto se atenúa).
- **Subtareas y envío al Gestor:** el menú ⋯ de cada tarea añade subtareas (contador y barra de progreso). Al marcar una tarea como hecha, el panel pregunta si la mandas al Gestor y, si dices que sí, abre el formulario ya rellenado.
- La cabecera con el saludo y las cifras solo cuenta lo que se ve: un apartado oculto o minimizado no aparece, y si no hay nada que mostrar, la cabecera desaparece.
- Menú **⋯ > Efectos visuales** reduce la aurora, el cristal y las animaciones en equipos lentos.

## Temas y apartados

Menú **⋯** > Tema de color: 19 temas a elegir (Aurora por defecto). Los botones Enlaces / Gestor / Notas de la barra superior muestran u ocultan cada apartado. La versión aparece junto al título.

## Listas de tareas

- **Sintaxis rápida** al crear o editar una tarea: `!alta` / `!media` / `!baja`, `@hoy` / `@mañana` / `@viernes` / `@3d` / `@15/12` y `#etiqueta`. Ejemplo: `Entregar informe !alta @viernes #informe`.
- Cada tarea tiene un menú `⋯` (editar, **añadir nota**, eliminar). Si tiene nota, aparece un icono de bloc de notas junto al título que la abre y la cierra.
- Arrastra el asa `⋮⋮` para reordenar o mover una tarea a otra lista. Pegar varias líneas crea una tarea por línea.
- Borrar, ordenar y archivar se pueden deshacer. En el menú ⋯ de cada lista: ordenar, limpiar hechas (van a un archivo plegable) y copiar como texto.
- Sobre cada lista aparece una franja con las tareas **vencidas**, **para hoy**, **próximas** y **sin fecha**; un clic filtra la lista a ese grupo y otro clic quita el filtro.
- Por defecto lo importante (prioridad alta y fecha cercana) sube arriba; se puede desactivar desde el menú ⋯ de la lista.

## Versiones

La versión aparece junto al título: funcionalidad mayor sube el primer número, funcionalidad menor el central y un cambio de interfaz el último; una corrección de errores añade el sufijo `-revN` (por ejemplo 2.9.3-rev1). Consulta `CHANGELOG.md`.
