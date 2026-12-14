# minibia-alertas

Alertas con pitido para Minibia (solo leen la pantalla y pitan; no tocan el juego).

- `alertas.js`: el código de las alertas. **La extensión se lo baja de aquí cada 3 min**: cambiar este archivo = actualizar a JM sin que haga nada.
- `extension/`: la extensión de Chrome (se instala una vez con "Cargar descomprimida").

- `curacion.js`: autocura por personaje (Lady Flow: life fluid F2 con vida <100, exura F3 con vida <150, utani hur F4 con maná >85). **La extensión `extension-curacion/` se lo baja de aquí cada 3 min.**
- `extension-curacion/`: la extensión de la curación (se instala una vez con "Cargar descomprimida").

- `extension-ladyflow/`: **extensión completa de Lady Flow** (caza + cura + alertas + panel). Solo arranca con Lady Flow. Se baja cada 3 min `larvas_ladyflow.js`, `curacion.js`, `alertas.js` y `panel_ladyflow.js` de la raíz de este repo; si GitHub falla usa la última copia buena.
- `panel_ladyflow.js`: el panel de abajo a la izquierda y el hunt analyzer. **Para estrenar versión: cambiar el archivo de la raíz, subir su `VER` y copiarlo a `extension-ladyflow/`.**
