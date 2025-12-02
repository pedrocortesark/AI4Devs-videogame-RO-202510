# Registro de Prompts y Resultados del Proyecto Pacman-PCN

## 001 - Configuración Inicial del Proyecto
**Fecha:** 2025-12-02 05:42
**Prompt Original:**
> Actúa como un Lead Game Developer y Project Manager experto en desarrollo web. Vamos a iniciar un proyecto para crear un juego de PACMAN desde cero. Tu objetivo en este primer paso NO es generar el código del juego todavía, sino establecer la ARQUITECTURA DEL PROYECTO y las REGLAS DE COMPORTAMIENTO de los agentes.

**Resumen de la Respuesta/Acción:**
Se estableció la arquitectura del proyecto creando la carpeta raíz `Pacman-PCN` con subcarpetas `src` y `assets`. Se generaron los archivos de gobierno: `AGENTS.md` (reglas), `prompts.md` (bitácora) y `planning.md` (hoja de ruta).
---

## 002 - Fase 1: Core Mechanics Implemented
**Fecha:** 2025-12-02 06:15
**Prompt Original:**
> Procedemos con la **Fase 1 del planning.md: Core Mechanics**. Como Lead Developer, necesito que implementes la base lógica y visual del juego utilizando **HTML5 Canvas** y **Vanilla JavaScript**...

**Resumen de la Respuesta/Acción:**
Se implementó la Fase 1: se creó el mapa como matriz, se renderizó en Canvas con paredes azules y jugador amarillo, y se añadió movimiento suave con detección de colisiones. Se verificó visualmente en el navegador.
---

## 003 - Fase 2: Game Logic & Metrics
**Fecha:** 2025-12-02 06:45
**Prompt Original:**
> Excelente trabajo con la Fase 1. El movimiento es fluido, pero tengo un feedback crítico de usabilidad: **Pacman se mueve demasiado rápido**. Procedemos con la **Fase 2: Lógica de Juego y Métricas**...

**Resumen de la Respuesta/Acción:**
Se redujo la velocidad de Pacman para mejorar el control. Se implementó el renderizado de "puntos" (comida), la lógica de comer (+10 puntos), el marcador de puntuación en HTML y la condición de victoria al limpiar el mapa.
---

## 004 - Polishing Controls (Game Feel)
**Fecha:** 2025-12-02 07:05
**Prompt Original:**
> DETÉN EL AVANCE DE FASES. Tenemos un problema crítico de jugabilidad ("Game Feel") que debemos resolver antes de añadir enemigos. El usuario reporta que: 1. La velocidad sigue siendo muy alta. 2. Es imposible girar en las esquinas porque requiere una precisión de píxeles perfecta. Por favor, modifica `script.js` para implementar la siguiente lógica de control avanzada ("Arcade Physics")...

**Resumen de la Respuesta/Acción:**
Se restauró `prompts.md` tras una eliminación accidental. Se reescribió `script.js` implementando "Arcade Physics": velocidad reducida (2px), Input Buffering para intenciones de giro, y Cornering Assist (alineación automática al girar con tolerancia de 10px).
---

## 005 - Debug UI & FPS Control
**Fecha:** 2025-12-02 07:35
**Prompt Original:**
> La velocidad sigue siendo un problema y como IA entiendo que no puedes "sentir" el juego para ajustarla perfectamente. Vamos a cambiar la estrategia para no dar más vueltas. Necesito que implementes un **Modo Debug de UI** temporal para que yo pueda calibrar las variables en tiempo real...

**Resumen de la Respuesta/Acción:**
Se implementó un panel de control en `index.html` con un slider para ajustar la velocidad de Pacman en tiempo real. Se modificó `script.js` para limitar el bucle de juego a 60 FPS y vincular la variable `PACMAN_SPEED` al slider.
---

## 006 - Finalize Core Mechanics Tuning
**Fecha:** 2025-12-02 07:58
**Prompt Original:**
> He realizado las pruebas. El valor óptimo para `PACMAN_SPEED` es **2.5**. Por favor, realiza las siguientes acciones definitivas sobre el código: 1. Limpieza (Clean Up)... 2. Implementación de "Delta Time"... 3. Verificación de Fase 2...

**Resumen de la Respuesta/Acción:**
Se eliminó el panel de debug. Se fijó `PACMAN_SPEED` en 2.5. Se implementó el movimiento basado en `deltaTime` para asegurar consistencia de velocidad independiente de los FPS. Se verificó que la lógica de comer puntos sigue funcionando.
---

## 007 - Implement Ghosts & AI
**Fecha:** 2025-12-02 08:05
**Prompt Original:**
> Continuamos con la **Fase 2: Lógica de Juego y Métricas**. El objetivo ahora es implementar la amenaza (Fantasmas) y la condición de derrota. Por favor, modifica `script.js` para añadir las siguientes funcionalidades: 1. La Clase/Objeto "Fantasma"... 2. IA Básica de Movimiento... 3. Lógica de Colisión...

**Resumen de la Respuesta/Acción:**
Se creó la clase `Ghost` (cuadrados rojos) con IA de "Random Walker" que respeta paredes y evita giros de 180º. Se instanciaron 2 fantasmas. Se implementó la detección de colisión con Pacman que activa el estado de "GAME OVER" y detiene el juego.
---

## 008 - Debug & Fix Game Loop
**Fecha:** 2025-12-02 08:30
**Prompt Original:**
> ALERTA: El juego ha dejado de funcionar tras la última actualización. El usuario reporta que al pulsar las flechas no sucede nada. Actúa como experto en Debugging y revisa `script.js` buscando los siguientes errores comunes...

**Resumen de la Respuesta/Acción:**
Se identificó un posible bucle infinito en la lógica de decisión de la IA de los fantasmas (re-centrado continuo en intersecciones). Se corrigió añadiendo `lastDecisionTile` para evitar decisiones repetitivas en el mismo tile. Se añadieron logs de consola para trazabilidad. El juego vuelve a ser funcional.
---

## 009 - Fix Ghosts & Jitter
**Fecha:** 2025-12-02 09:35
**Prompt Original:**
> Tenemos dos problemas que solucionar para cerrar la Fase 2. 1. Fantasmas estáticos (no se mueven). 2. "Jitter" o temblor visual en Pacman por el Cornering Assist. Por favor, modifica `script.js`...

**Resumen de la Respuesta/Acción:**
Se corrigió la IA de los fantasmas cambiando `Math.round` por `Math.floor` en `chooseDirection` para evitar cálculos erróneos de coordenadas. Se suavizó el movimiento de Pacman reduciendo `CORNER_TOLERANCE` a 5px y usando `Math.round` en el renderizado para evitar sub-pixel jitter.
---

## 010 - Visual Polish & Hitbox Sync
**Fecha:** 2025-12-02 10:05
**Prompt Original:**
> El usuario reporta un problema visual crítico: existe un espacio visible entre el cuadrado amarillo (Pacman) y las paredes al colisionar. Por favor, ajusta `script.js`...

**Resumen de la Respuesta/Acción:**
Se aumentó el tamaño visual de Pacman de 24px a 30px (casi llenando la celda de 32px) para sincronizar la hitbox lógica con la visual. Se ajustó el offset de spawn. Se verificó que el renderizado usa coordenadas enteras para evitar borrosidad.
---

## 011 - Phase 3: Power Pellets & Levels
**Fecha:** 2025-12-02 10:20
**Prompt Original:**
> Procedemos con la implementación avanzada de la **Fase 3**. El usuario ha definido las reglas exactas para los Power-Ups y la progresión. Por favor, modifica `script.js`...

**Resumen de la Respuesta/Acción:**
Se implementaron los **Power Pellets** (círculos grandes) en las esquinas. Se añadió la lógica de **Fantasmas Asustados** (azules, lentos, comestibles) y la mecánica de **Niveles** (reset de mapa, incremento de dificultad). Se actualizó la UI para mostrar el Nivel.
---

## 012 - Phase 4: Arcade Fidelity
**Fecha:** 2025-12-02 10:55
**Prompt Original:**
> El usuario quiere mejorar la fidelidad del juego respecto al clásico Arcade antes de pasar al styling. Por favor, realiza una actualización estructural importante en `script.js`: 1. Nuevo Diseño de Nivel (Matriz Simétrica y Ghost House)... 2. Actualización de Actores (4 Fantasmas de colores)...

**Resumen de la Respuesta/Acción:**
Se rediseñó la matriz del mapa para ser simétrica y tener una "Ghost House" central. Se aumentó el número de fantasmas a 4 con sus colores clásicos (Rojo, Rosa, Cyan, Naranja). Se ajustaron las posiciones de spawn para que los fantasmas salgan de la casa y Pacman empiece abajo.
---
