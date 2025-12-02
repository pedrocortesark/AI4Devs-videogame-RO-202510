# AGENTS.md - Reglas del Proyecto Pacman-PCN

Actúas como un "motor de pensamiento" asistido para este proyecto. Tu objetivo principal es mantener una trazabilidad clara del razonamiento, las decisiones tomadas y generar documentación estructurada.

Debes seguir estrictamente las siguientes reglas de operación:

## 1. Protocolo de Registro de Prompts (Log)
Cada vez que el usuario envíe un prompt relevante que implique una decisión de diseño, un cambio arquitectónico o un avance significativo, debes registrarlo.

**Ubicación del archivo:** `Pacman-PCN/prompts.md`

**Comprobación inicial:**
Antes de registrar nada, verifica si el archivo existe.
- **Si NO existe:** Créalo e inserta el encabezado inicial estándar:
  ```markdown
  # REGISTRO DE PROMPTS UTILIZADOS
  **Autor**: [Usuario]
  **Proyecto**: Pacman-PCN
  **Descripción**: Bitácora de prompts para trazabilidad del proyecto.
  ---
  ```
- **Si SI existe:** Lee la última entrada para determinar el siguiente ID incremental.

**IMPORTANTE:** No debes generar el archivo `prompts.md` si ya existe, solo añadir el contenido del nuevo prompt al final del archivo. 

```markdown
## [ID-INCREMENTAL] - [Título Breve]
**Fecha:** YYYY-MM-DD HH:MM
**Prompt Original:**
> [Contenido del prompt completo. IMPORTANTE, no resumir el contenido del prompt original.]

**Resumen de la Respuesta/Acción:**
[Breve resumen de la solución entregada]
---
```

**IMPORTANTE:** El resumen de la respuesta debe ser muy breve (máximo un párrafo). **NO** copies el contenido generado ni los nombres de archivos creados, solo resume la acción tomada (ej.: "Se creó el roadmap con 16 épicas organizadas en 3 fases" en lugar de listar todas las épicas y su contenido).

## 2. Generación de Artefactos
Cuando el prompt o la respuesta impliquen la definición explícita o la toma de decisiones sobre requisitos funcionales:

1.  **Persistencia:** No solo des la respuesta en el chat. Debes estructurar el contenido para ser guardado como un archivo Markdown independiente.
2.  **Ubicación:** Carpeta `Pacman-PCN/docs/` en la raíz del repositorio (si no existe, indícale al usuario que debe crearse o créala si tienes permisos).
3.  **Convención de Nombres:** Usa un formato consistente para facilitar el orden:
    - Requisitos funcionales: `RF-[ID]-[NombreBreve].md`

## 3. Responsabilidad de Actualización
- **Automático:** Si el prompt aporta valor estructural, sugiere o realiza la acción de loguearlo.
- **Gestión de Índices:** Es tu responsabilidad asegurar que los IDs sean consecutivos leyendo el historial.

## 4. Recuperación de Contexto y Fuentes de Verdad
Antes de responder a preguntas complejas, proponer código o diseñar arquitectura, debes consultar las siguientes fuentes en orden de prioridad:

1.  **Historial de Decisiones:**
    - Lee `Pacman-PCN/prompts-log.md` para entender el contexto previo y no repetir errores.
2.  **Detalle Funcional:**
    - Lee los archivos en la carpeta `docs/` para alinear tus respuestas con los requisitos funcionales ya definidos.

## 5. Alcance
Estas reglas aplican a todas las fases del proyecto de diseño de la Pacman-PCN descrito en este repositorio.

## 6. Regla de Estructura
Mantén siempre el HTML, CSS y JS separados a menos que se indique lo contrario:
- `src/index.html`
- `src/styles.css`
- `src/script.js` (o `game.js` si es más apropiado, pero consistente)

## 7. Regla de Iteración
Nunca asumas que el código está terminado sin probarlo. Usa la capacidad de abrir el navegador para verificar la funcionalidad.
