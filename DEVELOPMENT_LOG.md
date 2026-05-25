#  Día 1 — Configuración Inicial

## Objetivos

- Crear Angular workspace
- Generar library y demo app
- Configurar Angular 17 standalone
- Configurar Tailwind CSS v3

---

## Decisiones Técnicas

Se separó el proyecto en:
- `projects/ui-lib`
- `projects/demo-app`

para mantener desacoplamiento y reutilización.

---

## Convenciones Aplicadas

- Standalone Components
- OnPush
- Signals API
- strict typing
- prefijo `ui-`

---

## Retos Encontrados

### Problema

Integrar correctamente la Angular Library dentro del workspace.

### Solución

Se exportaron todos los componentes desde `public-api.ts`.

---

#  Día 2 — Desarrollo de la Librería

##  ui-button

Se implementó:
- variantes visuales
- loading state
- disabled state
- tamaños dinámicos

---

##  ui-card

Se implementó usando:
- `ng-content`
- elevaciones configurables

---

##  ui-select

Se utilizó:
- `model()`
- Signals API
- emisión del objeto seleccionado completo

---

##  ui-table

Tabla genérica usando:

```ts
<T extends Record<string, unknown>>