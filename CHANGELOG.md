# Historial de versiones

Criterio de versiones:
- **Cambio de funcionalidad mayor** → primer número (3.0.0).
- **Cambio de funcionalidad menor** → número central (2.9.0).
- **Cambio de interfaz** (sin funcionalidad nueva) → último número (2.9.1).
- **Corrección de un error** → sufijo `-revN` sobre la versión corregida (2.9.3-rev1). `N` empieza en 1 y se reinicia cuando cambia la versión.

## 3.3.4
- Los enlaces destacados ya no llevan estrella: se distinguen solo por el tinte, el borde y el punto pulsante del color del enlace.

## 3.3.3
- Resalte de los enlaces destacados más suave: menos brillo y borde, letra semigruesa y estrella más discreta.

## 3.3.2
- Los enlaces destacados ya no suben arriba: se quedan en su sitio. Y el resalte usa el color del propio enlace (brillo, borde y estrella), no el dorado.

## 3.3.1
- Los enlaces destacados ya no cambian de tamaño: mismo alto y misma letra que el resto; solo se distinguen por el color dorado, la estrella, el punto pulsante y el orden.

## 3.3.0
- Enlaces destacados: desde el menú ⋯ de un enlace, «Destacar» / «Quitar destacado». El destacado sube al principio de su categoría (sin cambiar el orden guardado), con borde y brillo dorado, estrella, punto pulsante y letra algo más gruesa; el resto de la categoría se atenúa (todos conservan el mismo tamaño). Se conserva al editar el enlace y en las copias de seguridad.

## 3.2.4
- Las tareas con fecha de hoy muestran «vence hoy» (nunca «vencida»; esa etiqueta solo sale cuando la fecha ya pasó).

## 3.2.3
- La lista del To-Do muestra como máximo 5 tareas (antes 3); el resto, con scroll.

## 3.2.2
- La lista del To-Do muestra como máximo 5 tareas a la vez; a partir de la cuarta, el resto queda con scroll. La altura se ajusta sola si una tarea crece (subtareas, nota abierta).

## 3.2.1
- El To-Do se amplía solo según crecen sus tareas y subtareas (ya no se queda en una altura fija con barra interna). Solo hay un tope para que la cabecera siga a la vista: pasado ese punto la lista tiene su propia barra de desplazamiento.

## 3.2.0
- Subtareas: desde el menú ⋯ de cada tarea, «Añadir subtarea…» (Enter para encadenar otra, Esc para acabar). La tarea muestra un contador «2/4» (clic para plegar o desplegar) y una barra de progreso; cada subtarea tiene su casilla y su menú (editar, eliminar con deshacer). Al marcar la última, la tarea se completa; al marcar la tarea, sus subtareas se completan. El buscador y «Copiar como texto» también las incluyen.
- Al marcar una tarea como hecha se pregunta si se manda al Gestor. Con «Sí» se abre el Gestor (aunque estuviera oculto o en móvil) con la fecha de hoy, la descripción (con las subtareas hechas) y el ticket si aparece en el texto, para completarlo o corregirlo antes de guardar.

## 3.1.1
- El icono de nota pasa a la derecha de la tarea, junto al menú ⋯, y la nota queda cerrada hasta que se pulsa el icono (también tras guardarla).

## 3.1.0
- Notas en las tareas: desde el menú ⋯ de cada tarea se añade, edita o quita una nota (Ctrl+Enter o salir del campo guarda, Esc cancela). Las tareas con nota muestran un icono de bloc de notas junto al título; un clic lo abre y lo cierra, y al pasar el ratón se ve un adelanto.
- El lápiz y la X de cada tarea se sustituyen por el menú de tres puntos (editar, nota, eliminar), como en el resto del panel; lo mismo en el archivo de hechas (restaurar, borrar).
- El buscador (Ctrl+K) también busca dentro de las notas de las tareas, y "Copiar como texto" las incluye.

## 3.0.1
- Interfaz: banner de resumen mucho más bajo (una sola fila); enlaces otra vez como filas con su color, sin iconos, con el estilo gráfico de la 3.0; el texto de botones y pestañas usa el color que define cada tema (se leía mal en Grafito y otros temas claros).
- Corrección: las columnas se adaptan al ancho de la ventana (antes, un ancho guardado en píxeles podía dejar la columna de Notas cortada por la derecha) y el formulario del Gestor se reorganiza cuando su columna es estrecha.

## 3.0.0
- Rediseño completo "Aurora": fondo de aurora que se mueve, tarjetas de cristal, esquinas redondeadas, barra superior en píldora, pestañas con degradado y enlaces como teselas con icono. Usa los colores de cada tema, así que vale para los 19 temas. Aurora pasa a ser el tema por defecto (quien ya tenía un tema guardado lo conserva).
- Cabecera de resumen del día: saludo según la hora, anillo de progreso de tareas, vencidas, para hoy y actuaciones del trimestre con su gráfica de los últimos 7 días. Solo muestra lo que se ve: si un apartado está oculto o minimizado, no aparece en la cabecera, y si no queda nada que mostrar, la cabecera se oculta.
- Buscador global (Ctrl+K o botón de la barra): busca en tareas, actuaciones del año, enlaces y notas de los apartados visibles, y permite añadir una tarea con la sintaxis rápida o lanzar acciones (copia de seguridad, imprimir).
- Menú ⋯ > "Efectos visuales": se pueden reducir la aurora, el cristal y las animaciones. También se respeta el ajuste de movimiento reducido del sistema.

## 2.13.0
- La franja resumen de cada lista incluye también las tareas "sin fecha", y un clic las filtra como al resto de grupos.

## 2.12.1
- Interfaz: las tareas pendientes sin fecha muestran el chip "SIN FECHA".

## 2.12.0
- Se elimina la caja "Hoy" (duplicaba tareas). En su lugar, cada lista muestra una franja con las tareas vencidas, para hoy y próximas; un clic filtra la lista a ese grupo.
- "Importantes primero" pasa a ser el orden por defecto (se puede desactivar en el menú de la lista).

## 2.11.0
- Listas de tareas con más jerarquía visual: las de prioridad alta destacan con tinte rojo, negrita y chip sólido; las vencidas laten con borde rojo; las hechas se aplanan; la barra de progreso se ve siempre.
- Avisos en la cabecera de cada lista con las tareas altas pendientes (▲) y las vencidas (⏰).
- Nueva opción "Importantes primero (automático)" en el menú de la lista, sin alterar el orden guardado.

## 2.10.0
- Listas de tareas: prioridad (`!alta`, `!media`, `!baja`), fecha límite (`@hoy`, `@mañana`, `@viernes`, `@3d`, `@15/12`) y etiqueta (`#nombre`) con sintaxis rápida y vista previa; chips de color según la fecha (vencida, hoy, próxima).
- Las tareas se reordenan arrastrando el asa ⋮⋮, también hacia otra lista. Pegar varias líneas crea una tarea por línea.
- Deshacer al borrar, ordenar o archivar; "Limpiar hechas" mueve las completadas a un archivo plegable (restaurar o vaciar).
- Vista "Hoy" con las tareas vencidas o de hoy de todas las listas; barra de progreso en cada lista; copiar una lista como texto.

## 2.9.4
- Interfaz: los botones de editar y borrar de cada enlace pasan a un menú de tres puntos, sin cuadro oscuro sobre el enlace.

## 2.9.3
- Interfaz: se quita el cuadrado de color junto al nombre de la categoría, que se superponía al texto.

## 2.9.2
- Interfaz: las categorías de enlaces se minimizan y expanden desde la cabecera, con flecha, igual que las notas.

## 2.9.1
- Interfaz: las acciones de categorías, notas, listas y bloc de notas pasan a un menú de tres puntos.

## 2.9.0
- Las categorías de enlaces se pueden editar: nombre y color general, que se aplica a los enlaces sin color propio.

## 2.8.1
- Informe: gráfica de participación por tipo (generadas, participadas y revisadas) a todo el ancho, bajo el cuadro de indicadores.

## 2.8.0
- Informe: resumen con el total de actuaciones (suma de incidencias, peticiones y tareas) y días de teletrabajo, leyendas de siglas y numeración de páginas.

## 2.7.0
- En móvil se muestra un apartado cada vez, con pestañas inferiores.

## 2.6.0
- Bloc de notas, listas y notas se pueden minimizar; las listas muestran el contador de tareas hechas; el tamaño de los campos solo se guarda si se redimensiona a mano.
- Botones "Nota" y "Lista" dentro del apartado Notas.

## 2.5.0
- Cada enlace puede tener su propio color de resaltado.

## 2.4.0
- Las tareas de las listas se pueden editar; las listas se abren siempre al cargar.

## 2.3.0
- Menú de tres puntos con copia de seguridad, carga, tema y restablecer tamaños; botón de recargar; versión visible.

## 2.2.0
- Enlaces por defecto desde `data/links.json`; nombre, unidad y localidad del informe configurables; sin datos personales en el código.

## 2.1.0
- Se puede elegir qué apartados mostrar (Enlaces, Gestor, Notas) y el espacio se reparte solo.
- Se recuerdan entre sesiones los tamaños de los campos, los apartados visibles y el estado de las notas.
- Temas de color.
