# CRM de Ventas

Aplicación web para gestionar leads y convertirlos en prospectos con un flujo de validaciones simuladas: registro, antecedentes y score. Está construida con React 19, Vite y Tailwind CSS.

Demo en vivo: [sarcilag.github.io/CRM-VENTAS](https://sarcilag.github.io/CRM-VENTAS/)

## Qué hace

- La app separa leads y prospectos en pestañas. Un lead pasa a prospecto cuando aprueba todas las validaciones.
- Las validaciones de registro y antecedentes corren en paralelo; si ambas pasan, se calcula el score (0–100). El estado de cada validación se ve en tiempo real.
- El panel de detalle muestra la información del lead o prospecto, el historial de validaciones y el score (Básico 60–74, Bueno 75–89, Excelente 90–100).
- La búsqueda filtra en tiempo real por nombre, email o ID.
- Utilidades: copiar email al portapapeles, notificaciones toast propias (auto-dismiss a los 4 s) y cambio automático a la pestaña de prospectos tras la conversión.
- Tema claro/oscuro persistido en `localStorage`, sin parpadeo inicial.
- Pantalla de carga inicial y página 404 personalizada.

## Stack

- React 19 + Vite 7 (JavaScript)
- Tailwind CSS 3.4, lucide-react (iconografía) y framer-motion (animaciones)
- React Router 7 con `HashRouter` para compatibilidad con GitHub Pages
- Vitest, Testing Library y `jsdom` para tests

## Cómo correrlo

Requisitos: Node.js LTS y npm.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera dist/
npm run preview    # sirve el build de producción
```

## Tests y lint

```bash
npm run lint
npm run test:run       # Vitest en modo CI
npm run test:ui        # interfaz visual de Vitest
npm run test:coverage
```

Los tests cubren componentes comunes (`Avatar`, `InfoField`), el `ThemeContext` y el hook `useLoadingScreen`. El setup de Vitest vive en `src/test/setup.js`.

## CI/CD

El workflow `.github/workflows/main.yml` corre en cada push a `master`:

1. Lint (`npm run lint`) y tests (`npm run test:run`) en paralelo.
2. Build y despliegue a GitHub Pages (`dist/`) solo si ambos pasan.

## Estructura

```text
src/
├── components/        # common, layout, leads, prospects, shared, tabs, toast
├── context/           # CRMContext, ThemeContext, ToastContext
├── data/              # datos mock de leads
├── hooks/             # useSearch, useToast, useLoadingScreen, useCopyToClipboard
├── services/          # validationService (validaciones simuladas)
├── test/              # setup de Vitest
├── App.jsx
└── main.jsx
```

## Decisiones y limitaciones

- Las validaciones son simuladas: `src/services/validationService.js` devuelve respuestas mock, sin backend ni persistencia real. El objetivo del proyecto es demostrar el flujo de estado, la UI y la organización por componentes.
- `HashRouter` se usa para que las rutas funcionen al servir la app desde GitHub Pages.
- JavaScript en lugar de TypeScript fue una decisión de prototipado para priorizar velocidad de entrega.
- Posibles mejoras: backend real con persistencia, autenticación, migración a TypeScript, accesibilidad auditada y tests end-to-end con Cypress o Playwright.

## Licencia

MIT. Ver [LICENSE](./LICENSE).
