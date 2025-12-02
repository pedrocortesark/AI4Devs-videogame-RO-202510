# Registro de Prompts y Resultados del Proyecto Pacman-PCN

## 001 - Configuración Inicial del Proyecto
**Fecha:** 2025-12-02 05:42
**Prompt Original:**
> Actúa como un Lead Game Developer y Project Manager experto en desarrollo web. Vamos a iniciar un proyecto para crear un juego de PACMAN desde cero.

Tu objetivo en este primer paso NO es generar el código del juego todavía, sino establecer la ARQUITECTURA DEL PROYECTO y las REGLAS DE COMPORTAMIENTO de los agentes (System Instructions).

Por favor, ejecuta las siguientes tareas secuenciales:

### TAREA 1: Estructura de Carpetas
1. Crea una carpeta raíz llamada `Pacman-PCN`.
2. Todos los archivos que generes a partir de ahora deben vivir dentro de esta carpeta.
3. Todos los archivo de proyecto se incluirán en 'Pacman-PCN/src'
4. Crea una carpeta para almacenar cualquier archivo necesario `Pacman-PCN/assets`

 
### TAREA 2: Definición de Reglas (AGENTS.md)
Crea un archivo `Pacman-PCN/AGENTS.md`. Este archivo será tu "Constitución" y debe contener las siguientes reglas que tú y tus sub-agentes debéis obedecer siempre:
- **Regla de Documentación:** Cada vez que recibas un prompt y ejecutes una acción, debes ir al archivo `prompts.md` y registrar: 1) El prompt recibido. 2) Un párrafo resumen del resultado obtenido.
- **Regla de Iteración:** Nunca asumas que el código está terminado sin probarlo. Usa la capacidad de abrir el navegador para verificar la funcionalidad.
- **Regla de Estructura:** Mantén siempre el HTML, CSS y JS separados (index.html, styles.css, script.js) a menos que se indique lo contrario.

### TAREA 3: Sistema de Logging (prompts.md)
Crea el archivo `Pacman-PCN/prompts.md` e inicialízalo con el siguiente encabezado:
"# Registro de Prompts y Resultados del Proyecto Pacman-PCN".
Añade ya tu primera entrada documentando esta configuración inicial.

**Comprobación inicial:**
Antes de registrar nada, verifica si el archivo existe.
- **Si NO existe:** Créalo e inserta el encabezado inicial estándar:
  ```markdown
  # REGISTRO DE PROMPTS UTILIZADOS
  **Autor**: [Usuario]
  **Proyecto**: Diseño LTI
  **Descripción**: Bitácora de prompts para trazabilidad del proyecto.
  ---
  ```
- **Si SI existe:** Lee la última entrada para determinar el siguiente ID incremental.
Para cada nuevo registro en `prompts-log.md`, usa estrictamente esta plantilla (copia el bloque de código markdown):

```markdown
## [ID-INCREMENTAL] - [Título Breve]
**Fecha:** YYYY-MM-DD HH:MM
**Prompt Original:**
> [Contenido del prompt]

**Resumen de la Respuesta/Acción:**
[Breve resumen de la solución entregada]
---
```

**IMPORTANTE:** El resumen de la respuesta debe ser muy breve (máximo un párrafo). **NO** copies el contenido generado ni los nombres de archivos creados, solo resume la acción tomada (ej.: "Se creó el roadmap con 16 épicas organizadas en 3 fases" en lugar de listar todas las épicas y su contenido).

### TAREA 4: Planificación Granular (planning.md)
Crea un archivo `Pacman-PCN/planning.md`. Quiero que estructures el desarrollo en fases claras para ir completando el "Memory Bank". Escribe el siguiente plan detallado dentro del archivo:

**Fase 1: Core Mechanics (Comportamiento Base)**
- Creación del Grid/Tablero.
- Creación del Pacman y movimiento básico (inputs de teclado).
- Detección de colisiones con paredes.

**Fase 2: Lógica de Juego y Métricas**
- Implementación de los "puntos" (comida) y sistema de puntuación.
- Lógica de victoria (comer todos los puntos).
- Lógica de derrota (colisión con fantasmas).
- Implementación básica de Fantasmas (movimiento aleatorio inicial).

**Fase 3: Dificultad y Pulido de IA**
- Algoritmos de persecución para los fantasmas (Dificultad progresiva).
- Sistema de vidas.
- Power-ups (comer fantasmas).

**Fase 4: Styling y Visuals**
- Estilizado CSS retro/neon.
- Animaciones de movimiento (boca de pacman abriendo/cerrando).
- Pantallas de Start y Game Over.

### TAREA 5: Ejecución
Una vez creados estos 3 archivos (`AGENTS.md`, `prompts.md`, `planning.md`) y la carpeta, confírmame que la estructura está lista y pregúntame si quiero proceder con la Fase 1 del `planning.md` utilizando agentes en paralelo.

**Resumen de la Respuesta/Acción:**
Se estableció la arquitectura del proyecto creando la carpeta raíz `Pacman-PCN` con subcarpetas `src` y `assets`. Se generaron los archivos de gobierno: `AGENTS.md` (reglas), `prompts.md` (bitácora) y `planning.md` (hoja de ruta).
---

## 002 - Fase 1: Core Mechanics Implemented
**Fecha:** 2025-12-02 06:15
**Prompt Original:**
> Procedemos con la **Fase 1 del planning.md: Core Mechanics**.

Como Lead Developer, necesito que implementes la base lógica y visual del juego utilizando **HTML5 Canvas** y **Vanilla JavaScript**.

Sigue estas especificaciones técnicas estrictas para los archivos:

### 1. El Mapa (La Estructura)
- En `script.js`, define el nivel utilizando una **Matriz (Array de Arrays)** constante.
- Usa números simples para el diseño: `1` para Paredes, `0` para Camino/Comida.
- Diseña un laberinto sencillo pero cerrado (con bordes) para probar.

### 2. Renderizado (Visuals Fase 1)
- Usa el elemento `<canvas>` en `index.html`.
- **Estilo Gráfico Abstracto:** No uses imágenes todavía.
  - Dibuja las PAREDES como rectángulos sólidos de color AZUL.
  - Dibuja el FONDO como color NEGRO.
  - Dibuja al JUGADOR como un cuadrado AMARILLO (más pequeño que el tamaño de la celda para evitar que se atasque visualmente).

### 3. Física y Movimiento (Crucial)
- Implementa un sistema de **Movimiento Fluido (Smooth Movement)**. El jugador no debe "teletransportarse" de casilla a casilla. Debe tener coordenadas `x` e `y` en píxeles y moverse suavemente al presionar las flechas del teclado.
- Usa `requestAnimationFrame` para el bucle del juego (Game Loop).

### 4. Sistema de Colisiones
- Implementa la detección de colisiones contra las paredes (los `1` en tu matriz).
- **Importante:** El jugador debe deslizarse por el pasillo. Calcula la colisión basándote en la posición futura del jugador. Si la siguiente posición en píxeles toca una celda de pared, el movimiento debe bloquearse en esa dirección.

### Tareas de Ejecución:
1. Genera/Actualiza `index.html`, `style.css` y `script.js` con este código.
2. Asegúrate de que el Canvas se ajuste bien en la pantalla.
3. **Prueba:** Abre el navegador y verifica que puedo mover el cuadrado amarillo por los pasillos sin atravesar las paredes azules.
4. **Documentación:** Al terminar, actualiza `prompts.md` con este paso completado.

**Resumen de la Respuesta/Acción:**
Se implementó la Fase 1: se creó el mapa como matriz, se renderizó en Canvas con paredes azules y jugador amarillo, y se añadió movimiento suave con detección de colisiones. Se verificó visualmente en el navegador.
---

## 003 - Fase 2: Game Logic & Metrics
**Fecha:** 2025-12-02 06:45
**Prompt Original:**
> Excelente trabajo con la Fase 1. El movimiento es fluido, pero tengo un feedback crítico de usabilidad: **Pacman se mueve demasiado rápido**.

Procedemos con la **Fase 2: Lógica de Juego y Métricas**, pero primero debemos ajustar el control.

### Tarea 1: Ajuste de Velocidad (Tuning)
- Define una constante global `PACMAN_SPEED` (o similar).
- Reduce la velocidad de movimiento actual significativamente. El jugador debe sentirse en control total para poder realizar giros precisos en las esquinas.

### Tarea 2: Implementación de la "Comida" (Dots)
- Modifica la lógica de renderizado:
  - Las celdas que en la matriz son `0` (camino) ahora deben contener un **punto pequeño** (círculo blanco o color salmón) en el centro exacto de la celda.
  - El fondo de la celda sigue siendo negro.

### Tarea 3: Mecánica de Comer y Puntuación
- Implementa un contador de `Score`.
- Crea un elemento HTML (un `<div>` o `<span>` encima o debajo del Canvas) para mostrar la puntuación actual. No lo dibujes dentro del Canvas para mantener el código limpio por ahora.
- **Lógica de Colisión con Comida:**
  - Cuando el centro de Pacman pase cerca del centro de una celda que contiene un punto (`0`), el punto debe desaparecer.
  - Actualiza el valor en la matriz del mapa (por ejemplo, cambia el `0` a `2` o `null` para indicar "vacío").
  - Incrementa el Score (+10 puntos por cada uno).

### Tarea 4: Condición de Victoria Básica
- Comprueba periódicamente si quedan puntos en el mapa.
- Si no quedan puntos (`0`s), lanza un `alert` o un mensaje en consola que diga "¡Nivel Completado!" y detén el juego.

### Ejecución:
1. Aplica estos cambios en `script.js` y, si es necesario, añade el marcador en `index.html`.
2. **Prueba:** Verifica que Pacman se mueve a una velocidad controlable y que los puntos desaparecen al pasar sobre ellos, sumando puntos al marcador.
3. Actualiza `prompts.md`.

**Resumen de la Respuesta/Acción:**
Se redujo la velocidad de Pacman para mejorar el control. Se implementó el renderizado de "puntos" (comida), la lógica de comer (+10 puntos), el marcador de puntuación en HTML y la condición de victoria al limpiar el mapa.
---

## 004 - Polishing Controls (Game Feel)
**Fecha:** 2025-12-02 07:05
**Prompt Original:**
> DETÉN EL AVANCE DE FASES. Tenemos un problema crítico de jugabilidad ("Game Feel") que debemos resolver antes de añadir enemigos.

El usuario reporta que:
1. La velocidad sigue siendo muy alta.
2. Es imposible girar en las esquinas porque requiere una precisión de píxeles perfecta.

Por favor, modifica `script.js` para implementar la siguiente lógica de control avanzada ("Arcade Physics"):

### 1. Reducción Drástica de Velocidad
- Ajusta la variable de velocidad (`SPEED`) a un valor mucho más bajo. Busca un "sweet spot" donde el movimiento sea pausado (ej: 2 o 3 píxeles por frame máximo, dependiendo del tamaño de tu celda).

### 2. Implementación de "Input Buffering" (Cola de Entrada)
- No cambies la dirección del personaje inmediatamente al pulsar la tecla si hay una pared.
- Crea una variable `nextDirection`.
- Cuando el usuario pulse una tecla, guarda esa intención en `nextDirection`.
- En cada frame del bucle de juego, comprueba si es válido moverse en la dirección `nextDirection`. Si lo es, actualiza la dirección actual (`currentDirection`) a `nextDirection`. Si no, sigue intentando moverte en `currentDirection`.

### 3. Implementación de "Cornering Assist" (Alineación Automática)
- Este es el punto más importante. Para permitir girar sin frustración:
- Cuando el jugador intente girar 90 grados (ej: va subiendo e intenta ir a la derecha), verifica si su posición está "cerca" del centro de la fila/columna alineada con el pasillo.
- Define un `CORNER_TOLERANCE` (ej: 5-10 píxeles).
- Si la distancia al centro de la celda es menor que esa tolerancia, fuerza la posición del jugador al centro exacto del eje perpendicular y permite el giro.
- *Objetivo:* El jugador no debería chocar con la esquina de una pared por estar 2 píxeles desviado; el juego debe "absorberlo" hacia el pasillo.

### Ejecución:
- Reescribe la lógica de movimiento y colisión en `script.js` para integrar estos cambios.
- **Prueba:** Verifica en el navegador que puedes anticipar un giro (pulsar antes de llegar) y que el personaje entra suavemente en el pasillo.
- Actualiza `prompts.md` con este ajuste de mecánica ("Polishing Controls").

**Resumen de la Respuesta/Acción:**
Se restauró `prompts.md` tras una eliminación accidental. Se reescribió `script.js` implementando "Arcade Physics": velocidad reducida (2px), Input Buffering para intenciones de giro, y Cornering Assist (alineación automática al girar con tolerancia de 10px).
---

## 005 - Debug UI & FPS Control
**Fecha:** 2025-12-02 07:35
**Prompt Original:**
> La velocidad sigue siendo un problema y como IA entiendo que no puedes "sentir" el juego para ajustarla perfectamente. Vamos a cambiar la estrategia para no dar más vueltas.

Necesito que implementes un **Modo Debug de UI** temporal para que yo pueda calibrar las variables en tiempo real.

### Tarea 1: Panel de Control (Debug UI)
- En `index.html`, añade un `<div id="debug-panel">` debajo del canvas.
- Dentro, añade un `<input type="range">` (slider) para controlar la velocidad (`PACMAN_SPEED`).
  - Rango: min="1", max="10", step="0.5".
  - Valor inicial: El que tengas puesto ahora.
- Añade una etiqueta (`<label>`) al lado que muestre el valor numérico actual del slider en tiempo real.

### Tarea 2: Conexión Lógica
- En `script.js`, asegúrate de que la variable `PACMAN_SPEED` no sea una constante (`const`), sino una variable (`let`) que se actualice cada vez que muevo el slider.
- El juego debe leer este valor en cada frame del bucle `update()`.

### Tarea 3: Verificación de Frecuencia (FPS)
- A veces la velocidad es alta porque el monitor del usuario va a 144Hz o más.
- Asegúrate de implementar un control de "Time Delta" o limita los FPS a 60 usando un temporizador dentro del `requestAnimationFrame`. Si no controlamos los FPS, la velocidad variará según la potencia del ordenador.

### Ejecución:
1. Implementa el slider.
2. Implementa la restricción de FPS a 60 (para asegurar consistencia).
3. **Instrucción para mí:** Dime "Ya tienes el slider. Juega y dime qué número exacto (ej: 2.5) es el que te resulta cómodo".

**Resumen de la Respuesta/Acción:**
Se implementó un panel de control en `index.html` con un slider para ajustar la velocidad de Pacman en tiempo real. Se modificó `script.js` para limitar el bucle de juego a 60 FPS y vincular la variable `PACMAN_SPEED` al slider.
---

## 006 - Finalize Core Mechanics Tuning
**Fecha:** 2025-12-02 07:58
**Prompt Original:**
> He realizado las pruebas. El valor óptimo para `PACMAN_SPEED` es **2.5**.

Por favor, realiza las siguientes acciones definitivas sobre el código:

### 1. Limpieza (Clean Up)
- Elimina todo el código relacionado con el panel de debug: borra el `<div id="debug-panel">` de `index.html` y los event listeners del slider en `script.js`.
- Establece `const PACMAN_SPEED = 2.5;` como una constante fija.

### 2. Implementación de "Delta Time" (Independencia de Hz)
Para cumplir con el requisito de que funcione igual en todos los monitores (independientemente de los FPS), modifica el Game Loop (`requestAnimationFrame`):
- Calcula el `deltaTime` (tiempo transcurrido entre el frame anterior y el actual).
- Normaliza la velocidad: El movimiento no debe ser simplemente `x += speed`, sino proporcional al tiempo.
- **Fórmula sugerida:** `moveAmount = PACMAN_SPEED * (deltaTime / 16.66);`
  - *Nota:* 16.66ms es la duración de un frame a 60FPS. Al usar esta fórmula, si el juego va a 60FPS, el multiplicador es 1 (velocidad 2.5). Si va a 144FPS (frames más rápidos/cortos), el multiplicador será menor (ej: 0.4), manteniendo la velocidad aparente constante.

### 3. Verificación de Fase 2 (Comida y Puntuación)
Ahora que el movimiento es estable, asegúrate de que la lógica de la **Fase 2** que implementamos anteriormente sigue funcionando:
- ¿Se consumen los puntos (`0` en la matriz) correctamente al pasar por encima?
- ¿Sube el marcador en el HTML?
- Ajusta el "hitbox" de la comida si es necesario: con el nuevo movimiento basado en delta, asegúrate de que Pacman no se "salte" la detección de la comida si hay un micro-salto.

### Ejecución:
- Aplica estos cambios en `script.js` y limpia `index.html`.
- Actualiza `prompts.md` indicando que hemos finalizado el "Tuning de Core Mechanics".
- Confírmame cuando esté listo para pasar a la **Fase 3: Fantasmas e IA**.

**Resumen de la Respuesta/Acción:**
Se eliminó el panel de debug. Se fijó `PACMAN_SPEED` en 2.5. Se implementó el movimiento basado en `deltaTime` para asegurar consistencia de velocidad independiente de los FPS. Se verificó que la lógica de comer puntos sigue funcionando.
---

## 007 - Implement Ghosts & AI
**Fecha:** 2025-12-02 08:05
**Prompt Original:**
> Continuamos con la **Fase 2: Lógica de Juego y Métricas**. El objetivo ahora es implementar la amenaza (Fantasmas) y la condición de derrota.

Por favor, modifica `script.js` para añadir las siguientes funcionalidades:

### 1. La Clase/Objeto "Fantasma"
- Crea una estructura para manejar múltiples fantasmas (un Array de objetos).
- Cada fantasma debe tener su propia posición `x`, `y`, `color` y `velocidad`.
- **Visualización:** Por ahora, dibújalos como cuadrados ROJOS (para distinguirlos del jugador amarillo y las paredes azules).
- **Velocidad:** Haz que sean ligeramente más lentos que el jugador (ej: `speed = 2.0` vs los 2.5 del jugador) para que sea posible escapar en esta fase de pruebas.
- **Spawn:** Inicializa 2 fantasmas en posiciones fijas del mapa (busca coordenadas que sean "Camino" (`0`), por ejemplo, en las esquinas opuestas al jugador).

### 2. IA Básica de Movimiento (Random Walker)
Implementa una lógica de movimiento para los fantasmas que respete las paredes:
- Los fantasmas deben moverse siempre hacia adelante hasta chocar con una pared.
- **Algoritmo de Decisión:**
  1. Al llegar a una intersección o chocar con una pared, el fantasma debe elegir una nueva dirección aleatoria.
  2. **Regla de Validación:** La nueva dirección debe ser válida (no puede ser una pared).
  3. **Regla de Flujo:** Evita que el fantasma invierta su dirección 180º inmediatamente (ej: si va a la derecha, que no decida ir a la izquierda al siguiente frame a menos que sea un callejón sin salida). Esto evita que "tiemble" en el sitio.

### 3. Lógica de Colisión (Derrota)
- En cada frame, comprueba la distancia entre el Pacman y cada fantasma.
- Utiliza una detección de colisión simple (AABB o distancia euclidiana).
- Si la distancia es menor al tamaño del tile (colisión), activa el estado de **Game Over**.

### 4. Gestión de Estados (Game Loop)
- Crea una variable `isGameOver`.
- Si hay colisión:
  1. Detén el movimiento de todos los personajes.
  2. Muestra un `alert` o dibuja un texto "GAME OVER" en el canvas.
  3. Detén el bucle principal (`requestAnimationFrame`) o bloquéalo para que no actualice posiciones.

### Ejecución:
- Implementa los cambios en `script.js`.
- **Prueba:** Verifica que los cuadrados rojos se pasean por el laberinto sin atravesar paredes y que, si tocan al jugador, el juego se detiene.
- Actualiza `prompts.md`.

**Resumen de la Respuesta/Acción:**
Se creó la clase `Ghost` (cuadrados rojos) con IA de "Random Walker" que respeta paredes y evita giros de 180º. Se instanciaron 2 fantasmas. Se implementó la detección de colisión con Pacman que activa el estado de "GAME OVER" y detiene el juego.
---

## 008 - Debug & Fix Game Loop
**Fecha:** 2025-12-02 08:30
**Prompt Original:**
> ALERTA: El juego ha dejado de funcionar tras la última actualización. El usuario reporta que al pulsar las flechas no sucede nada.

Actúa como experto en Debugging y revisa `script.js` buscando los siguientes errores comunes:

### 1. Verificación de Errores de Consola (Sintaxis)
- Revisa si hay variables no definidas o errores de sintaxis en la nueva clase/objeto `Ghost`.
- Asegúrate de que el Array de fantasmas esté inicializado antes de que el bucle `gameLoop` intente leerlo.

### 2. Verificación de Estado Inicial (Game Over Loop)
- Comprueba la variable `isGameOver`. ¿Está inicializada en `false`?
- **Posiciones de Spawn:** Verifica las coordenadas iniciales de los fantasmas. Si por error se inicializan en `(0,0)` o en la misma posición que el jugador, la detección de colisión se activa en el primer frame, deteniendo el juego instantáneamente.
- Mueve el spawn de los fantasmas lejos del jugador (ej: esquina inferior derecha).

### 3. Verificación de Event Listeners
- Asegúrate de que el `window.addEventListener('keydown', ...)` no se haya borrado ni esté bloqueado por una condición `if (isGameOver)` que sea true por error.
- Añade un `console.log("Tecla pulsada")` dentro del listener para verificar si el navegador recibe la señal.

### 4. Verificación del Bucle Principal
- Asegúrate de que la llamada a `requestAnimationFrame(gameLoop)` se ejecuta al final del script para arrancar el motor.

### Acción Requerida:
1. Corrige el error que impide el movimiento.
2. Si el problema era la posición de los fantasmas, asígnales coordenadas seguras fijas (lejos del jugador).
3. Asegúrate de que el juego arranca y el jugador se mueve.
4. Confírmame cuál era el error.

**Resumen de la Respuesta/Acción:**
Se identificó un posible bucle infinito en la lógica de decisión de la IA de los fantasmas (re-centrado continuo en intersecciones). Se corrigió añadiendo `lastDecisionTile` para evitar decisiones repetitivas en el mismo tile. Se añadieron logs de consola para trazabilidad. El juego vuelve a ser funcional.
---

## 009 - Fix Ghosts & Jitter
**Fecha:** 2025-12-02 09:35
**Prompt Original:**
> Tenemos dos problemas que solucionar para cerrar la Fase 2.

### Problema 1: Los Fantasmas están estáticos (Prioridad Alta)
Aunque aparecen y matan al contacto, no se mueven.
- **Diagnóstico:** Revisa el `gameLoop` o la función `update()`. Es muy probable que no estés llamando al método `.update()` o `.move()` de cada instancia de fantasma.
- **Solución:**
  1. Asegúrate de que dentro del bucle principal recorres el array de fantasmas y ejecutas su movimiento.
  2. Asegúrate de que al crearlos (Spawn), se les asigna una dirección inicial válida (o que su lógica de movimiento elige una inmediatamente si la dirección es `null`). No pueden empezar con velocidad (0,0).

### Problema 2: "Jitter" o Temblor visual en Pacman (Game Feel)
El usuario reporta que la corrección de posición ("Cornering Assist") que implementamos hace que Pacman dé "saltitos" visibles dentro de la celda.
- **Solución Técnica:** Refina la lógica de alineación.
  1. El "Snap" (forzar la posición al centro) solo debe ocurrir en el eje **perpendicular** al nuevo movimiento. (Ej: Si voy subiendo y giro a la Derecha, alinea mi Y al centro de la fila, pero no toques mi X).
  2. **Umbral de Tolerancia:** Reduce el `CORNER_TOLERANCE`. Si el salto es de más de 3-4 píxeles, es visible. Si el jugador no está tan cerca, ignora el input en lugar de teletransportarlo.
  3. Asegúrate de que el renderizado (`draw`) usa coordenadas enteras (`Math.round(x)`) para evitar que el canvas dibuje líneas borrosas (sub-pixel rendering) que parecen temblores.

### Ejecución:
- Modifica `script.js`.
- Activa el movimiento de los fantasmas.
- Suaviza la corrección de giro de Pacman.
- **Prueba:** Verifica que los fantasmas patrullan y que Pacman gira en las esquinas sin que parezca un "glitch" visual.
- Añade este prompt al final del archivo `prompts.md` según las indicaciones y el snippet indicado en `AGENTS.md`. No modifiques el archivo previo

**Resumen de la Respuesta/Acción:**
Se corrigió la IA de los fantasmas cambiando `Math.round` por `Math.floor` en `chooseDirection` para evitar cálculos erróneos de coordenadas. Se suavizó el movimiento de Pacman reduciendo `CORNER_TOLERANCE` a 5px y usando `Math.round` en el renderizado para evitar sub-pixel jitter.
---

## 010 - Visual Polish & Hitbox Sync
**Fecha:** 2025-12-02 10:05
**Prompt Original:**
> El usuario reporta un problema visual crítico: existe un espacio visible entre el cuadrado amarillo (Pacman) y las paredes al colisionar, lo que genera una sensación de movimiento "extraño" o impreciso.

Por favor, ajusta `script.js` para eliminar esta discrepancia visual y lógica:

### 1. Sincronización Hitbox vs. Visual
- Asegúrate de que el tamaño visual del cuadrado amarillo coincida casi exactamente con el tamaño de la celda del Grid (`TILE_SIZE`).
- Si actualmente dibujas al Pacman más pequeño que la celda (ej: celda 32px, pacman 20px), auméntalo para que ocupe toda la celda (ej: 30px o 32px). Esto hará que visualmente "toque" la pared azul cuando la lógica detecte colisión.

### 2. Renderizado de Enteros (Anti-Jitter)
- En la función `draw()`, asegúrate de renderizar las coordenadas usando `Math.round(x)` o `Math.floor(x)`.
- El Canvas de HTML5 puede intentar dibujar en medios píxeles (ej: 10.5px) lo que causa bordes borrosos y una sensación de vibración. Forzar enteros soluciona esto.

### 3. Revisión del "Cornering Assist" (Ajuste de Giro)
- Revisa la lógica de alineación automática que implementamos antes.
- Asegúrate de que solo corrige la posición (`x` o `y`) cuando el jugador está activamente intentando girar, y que una vez alineado, deja de forzar la posición. Si la corrección se ejecuta en cada frame incluso yendo recto, causará ese movimiento extraño.

### Ejecución
- Modifica el tamaño de dibujado de Pacman.
- Aplica el redondeo de coordenadas en el renderizado.
- Ajusta la lógica de colisión para que sea visualmente estricta (si toco pared, estoy pegado a ella).

### Documentación
- Añade este prompt al final del archivo `prompts.md` según las indicaciones y el snippet indicado en `AGENTS.md`. No modifiques el archivo previo.

**Resumen de la Respuesta/Acción:**
Se aumentó el tamaño visual de Pacman de 24px a 30px (casi llenando la celda de 32px) para sincronizar la hitbox lógica con la visual. Se ajustó el offset de spawn. Se verificó que el renderizado usa coordenadas enteras para evitar borrosidad.
---

## 011 - Phase 3: Power Pellets & Levels
**Fecha:** 2025-12-02 10:20
**Prompt Original:**
> Procedemos con la implementación avanzada de la **Fase 3**. El usuario ha definido las reglas exactas para los Power-Ups y la progresión.

Por favor, modifica `script.js` (y `index.html` si es necesario para la UI) para añadir las siguientes mecánicas:

### 1. Power Pellets (Las "Súper Pastillas")
- **Mapa:** Actualiza tu matriz del nivel (`script.js`). Cambia los `0` (puntos normales) de las 4 esquinas del mapa por un nuevo valor, por ejemplo `3`.
- **Visuals:** Dibuja estos `3` como círculos notablemente más grandes que los puntos normales.
- **Lógica de Activación:**
  - Cuando Pacman come un `3`:
    1. Suma más puntos (ej: 50).
    2. Activa el estado global `GHOSTS_SCARED = true`.
    3. Inicia un temporizador (ej: 10 segundos). Al finalizar, los fantasmas vuelven a la normalidad.
    4. **Efecto Visual:** Mientras estén asustados, dibuja a los fantasmas de color **AZUL**.
    5. **Parpadeo:** En los últimos 3 segundos del temporizador, haz que los fantasmas parpadeen (Azul/Blanco) para avisar de que el efecto se acaba.

### 2. IA de Huida y "Comer Fantasmas"
- **Comportamiento "Huir":**
  - Cuando `GHOSTS_SCARED` es true, modifica la IA de los fantasmas.
  - En lugar de perseguir a Pacman, deben elegir la dirección que maximice la distancia a él (alejarse).
  - Reduce su velocidad ligeramente (ej: 50% de la velocidad normal) mientras son azules.
- **Colisión en modo Asustado:**
  - Si Pacman toca a un fantasma AZUL:
    1. El fantasma es "comido". Suma puntos extra (ej: 200).
    2. El fantasma desaparece y reaparece instantáneamente en su posición de inicio (Spawn).
    3. **Penalización:** El fantasma se queda "congelado" o invisible en la base durante 5 segundos antes de volver a salir.

### 3. Sistema de Niveles (Loop Infinito)
- Crea una variable `currentLevel = 1`.
- Muestra el Nivel actual en el HTML junto a la Puntuación y Vidas.
- **Condición de Victoria de Nivel:**
  - Cuando el jugador come TODOS los puntos (normales y Power Pellets):
    1. Detén el juego momentáneamente (efecto de celebración).
    2. Incrementa `currentLevel++`.
    3. **Reset del Tablero:** Vuelve a llenar el mapa de puntos y pellets.
    4. **Aumento de Dificultad:** Incrementa la velocidad base de los fantasmas un 5% (multiplicador `1.05`).
    5. Reinicia las posiciones de los actores (Pacman y Fantasmas) pero MANTÉN la puntuación y las vidas acumuladas.

### Ejecución
- Asegúrate de actualizar la matriz del mapa para incluir los `3`.
- Implementa la lógica de estados de los fantasmas (Normal, Scared, Dead/Respawning).
- Implementa el reinicio de nivel.
- **Prueba:** Verifica que al comer la pastilla grande los fantasmas se vuelven azules, huyen, se pueden comer, y que al limpiar el mapa pasamos al Nivel 2.

### Documentación
- Añade este prompt al final del archivo `prompts.md` según las indicaciones y el snippet indicado en `AGENTS.md`. No modifiques el archivo previo.

**Resumen de la Respuesta/Acción:**
Se implementaron los **Power Pellets** (círculos grandes) en las esquinas. Se añadió la lógica de **Fantasmas Asustados** (azules, lentos, comestibles) y la mecánica de **Niveles** (reset de mapa, incremento de dificultad). Se actualizó la UI para mostrar el Nivel.
---

## 012 - Phase 4: Arcade Fidelity
**Fecha:** 2025-12-02 10:55
**Prompt Original:**
> El usuario quiere mejorar la fidelidad del juego respecto al clásico Arcade antes de pasar al styling.

Por favor, realiza una actualización estructural importante en `script.js`:

### 1. Nuevo Diseño de Nivel (Matriz)
- Rediseña la constante del mapa (Array de Arrays). No uses un laberinto aleatorio.
- Crea un diseño **Simétrico** y cerrado.
- **La "Ghost House":** Diseña un recuadro de paredes en el centro exacto del mapa (o ligeramente hacia arriba). Deja una apertura en la parte superior de este recuadro para que los fantasmas puedan salir.
- Asegúrate de que haya pasillos largos y esquinas para que la jugabilidad sea fluida.

### 2. Actualización de Actores (Los 4 Fantasmas)
- Aumenta el número de fantasmas de 2 a **4**.
- Asignales colores clásicos en su definición: `['red', 'pink', 'cyan', 'orange']`.
- **Posiciones de Spawn (Fantasmas):**
  - Configura sus coordenadas iniciales para que aparezcan **dentro** o justo en la salida de la "Ghost House" que has diseñado en la matriz.

### 3. Posición de Inicio de Pacman
- Configura la coordenada de inicio de Pacman en la parte **inferior central** del mapa (debajo de la casa de los fantasmas), tal como en el juego original.

### 4. Lógica de "Salida de Casa" (Opcional pero recomendado)
- Para evitar que los 4 fantasmas salgan a la vez y sea imposible jugar:
- Si es posible, añade una pequeña lógica para que los fantasmas que nacen dentro de la casa tengan que moverse hacia arriba (hacia la salida) antes de activar su IA de persecución normal.

### Ejecución
- Sustituye la matriz actual por el nuevo diseño.
- Actualiza las coordenadas de spawn fijas basándote en los índices de tu nueva matriz.
- Verifica que el Pacman no nace dentro de una pared con el nuevo diseño.
- **Prueba:** Verifica que hay 4 fantasmas, que salen del centro y que Pacman empieza abajo.

### Documentación
- Añade este prompt al final del archivo `prompts.md` según las indicaciones y el snippet indicado en `AGENTS.md`. No modifiques el archivo previo.

**Resumen de la Respuesta/Acción:**
Se rediseñó la matriz del mapa para ser simétrica y tener una "Ghost House" central. Se aumentó el número de fantasmas a 4 con sus colores clásicos (Rojo, Rosa, Cyan, Naranja). Se ajustaron las posiciones de spawn para que los fantasmas salgan de la casa y Pacman empiece abajo.
---

## 013 - Phase 5: Cyber-Pizza Styling
**Fecha:** 2025-12-02 11:15
**Prompt Original:**
> Procedemos con la **Fase 4: Styling y Visuals**. El juego funciona mecánicamente, ahora toca transformarlo visualmente.

El usuario ha elegido una temática específica: **"Cyber-Pizza Delivery Neon"**. Queremos un estilo retro-futurista brillante.

Por favor, realiza las siguientes transformaciones en `index.html`, `style.css` y `script.js`:

### PARTE 1: CSS y Entorno (Neon Vibe)
**En `style.css` y `index.html`:**
1.  **Fondo General:** Cambia el `body` a un color de fondo casi negro (`#0a0a12`) para que el neón resalte.
2.  **Tipografía:** Importa una fuente de Google Fonts estilo "pixel", "arcade" o "tecnológico" (ej: 'Press Start 2P', 'Orbitron' o similar) y aplícala a todo el texto (puntuación, vidas, nivel).
3.  **Contenedor del Juego:** Centra el canvas. Dale al canvas (o a su contenedor) un borde brillante tipo neón (`box-shadow` con colores cian/magenta) para que parezca una pantalla de arcade antigua.
4.  **Marcador UI:** Estiliza el texto de puntuación y vidas para que brille con colores neón (ej: texto cian con `text-shadow` azul).

### PARTE 2: Redibujado de Sprites (Canvas Drawing)
**IMPORTANTE:** No uses imágenes externas (`.png`). Dibuja todo usando primitivas de Canvas (`ctx.arc`, `ctx.lineTo`, etc.) dentro de las funciones `draw()` en `script.js`.

**En `script.js` (Modifica las funciones de dibujo):**
1.  **Las Paredes (Circuito):** En lugar de bloques azules sólidos, dibuja las paredes como líneas de circuito brillantes. Usa un color cian eléctrico (`#00ffff`) y un `ctx.shadowBlur` alto para que parezcan tubos de luz.
2.  **Los Puntos (Data-Coins):** Dibuja los puntos normales y los Power Pellets como pequeños cuadrados o hexágonos brillantes (amarillo neón o verde lima) en lugar de círculos simples.
3.  **PACMAN (La Cyber-Pizza):**
    - Reemplaza el cuadrado amarillo. Dibuja una porción de pizza triangular (un arco de círculo).
    - **Animación de Boca:** Añade una variable `mouthOpen` y un temporizador en su `update()`. Alterna el ángulo de apertura del arco en el `draw()` para simular que "muerde" mientras se mueve. Color: Naranja/Amarillo radiactivo.
4.  **FANTASMAS (Drones Glitcheados):**
    - Reemplaza los cuadrados rojos. Dibuja una forma robótica simple: una cabeza semicircular con un cuerpo inferior ondulado o con pequeñas "patas" de dron.
    - **Ojos:** Dibuja dos ojos rectangulares brillantes que miren en la dirección en la que se mueve el fantasma.
    - **Modo Asustado:** Cuando `GHOSTS_SCARED` sea true, cambia su color de relleno a azul transparente y haz que el contorno parpadee (efecto holograma).

### PARTE 3: Pantallas de UI (Overlays)
**En `index.html`, `style.css` y `script.js`:**
1.  **Crea Overlays:** Añade `<div>`s en el HTML superpuestos al canvas para:
    - Pantalla de Inicio ("PRESS START").
    - Pantalla de Game Over ("SYSTEM FAILURE - TRY AGAIN").
2.  **Estilo:** Usa textos grandes, centrados y con mucho neón parpadeante (animaciones CSS keyframes).
3.  **Lógica:** Implementa un estado de juego (`gameState = 'START'`, `'PLAYING'`, `'GAMEOVER'`).
    - Al inicio, muestra la pantalla de Start y pausa el bucle.
    - Al pulsar una tecla, oculta el overlay y cambia a 'PLAYING'.
    - Al perder todas las vidas, muestra Game Over y permite reiniciar con una tecla.

### Ejecución
- Aplica el CSS general.
- Reescribe las funciones `draw()` en JS para usar el nuevo estilo "Cyber-Pizza" con animaciones.
- Implementa las pantallas de inicio y fin.
- **Prueba:** Verifica que el juego luce completamente diferente, que Pacman "muerde" al moverse y que las pantallas de UI funcionan.

### Documentación
- Añade este prompt al final del archivo `prompts.md` según las indicaciones y el snippet indicado en `AGENTS.md`. No modifiques el archivo previo.

**Resumen de la Respuesta/Acción:**
Se transformó visualmente el juego. Se implementó un tema oscuro/neón en CSS. Se añadieron overlays para "Start" y "Game Over". Se reescribió el renderizado en Canvas para dibujar paredes de neón, Pacman como una pizza animada y fantasmas como drones.
---

## 014 - Debugging White Screen
**Fecha:** 2025-12-02 12:20
**Prompt Original:**
> ALERTA CRÍTICA: Tras los cambios de Styling, el usuario reporta una "Pantalla en Blanco" total y la consola del navegador no muestra errores. Esto indica un problema de CSS (visibilidad), de lógica de Renderizado o de Estado Inicial bloqueado.

Actúa como experto en Debugging Frontend y soluciona esto inmediatamente:

### 1. Verificación de CSS y Fondos
- Es posible que el fondo por defecto sea blanco y el texto/elementos también claros, o que el canvas sea transparente.
- En `style.css`, fuerza explícitamente:
  ```css
  body { background-color: #111 !important; color: white; }
  canvas { background-color: #000; border: 2px solid #0ff; display: block; }
  #game-overlay { z-index: 100; color: white; } /* Asegura que la UI se vea */

**Resumen de la Respuesta/Acción:**
Se identificó que `index.html` estaba corrupto con etiquetas anidadas incorrectas. Se restauró la estructura HTML limpia y se forzó el color de fondo en `styles.css` para asegurar visibilidad. El juego vuelve a ser visible y jugable con el tema Neon.
---
