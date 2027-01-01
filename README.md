# CRM de Ventas

Aplicación web para gestionar leads y convertirlos en prospectos mediante un flujo de validaciones simuladas (registro, antecedentes y score). Construida con React 19, Vite y Tailwind CSS.

🔗 **Demo en vivo:** [sarcilag.github.io/CRM-VENTAS](https://sarcilag.github.io/CRM-VENTAS/)

## Qué hace

- **Leads y prospectos:** listas separadas en pestañas; un lead se convierte en prospecto cuando aprueba todas las validaciones.
- **Validaciones:** registro y antecedentes se ejecutan en paralelo; si ambas pasan, se calcula el score (0–100). El estado de cada validación se muestra en tiempo real.
- **Panel de detalle:** información del lead o prospecto, historial de validaciones y visualización del score (Básico 60–74, Bueno 75–89, Excelente 90–100).
- **Búsqueda:** filtrado en tiempo real por nombre, email o ID.
- **Utilidades:** copiar email al portapapeles, notificaciones toast propias (auto-dismiss a los 4 s) y cambio automático a la pestaña de prospectos tras la conversión.
- **Tema claro/oscuro:** persistido en `localStorage`, sin parpadeo inicial.
- **Estados de la app:** pantalla de carga inicial y página 404 personalizada.

## Stack

- **React 19** + **Vite 7** (JavaScript)
- **Tailwind CSS 3.4**, **lucide-react** (iconografía), **framer-motion** (animaciones)
- **React Router 7** con `HashRouter` para compatibilidad con GitHub Pages
- **Vitest** + **Testing Library** + `jsdom` para tests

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

Los tests cubren componentes comunes (`Avatar`, `InfoField`), el `ThemeContext` y el hook `useLoadingScreen`; el setup de Vitest vive en `src/test/setup.js`.

## CI/CD

El workflow `.github/workflows/main.yml` ejecuta en cada push a `master`:

1. **Lint** (`npm run lint`) y **tests** (`npm run test:run`) en paralelo.
2. **Build** y despliegue a **GitHub Pages** solo si ambos pasan (`dist/`).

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

- **Validaciones simuladas:** `src/services/validationService.js` simula las respuestas con datos mock; no hay backend ni persistencia real. El objetivo del proyecto es demostrar el flujo de estado, la UI y la organización por componentes.
- **HashRouter:** se usa para que las rutas funcionen al servir la app desde GitHub Pages.
- **JavaScript en lugar de TypeScript:** decisión de prototipado para priorizar velocidad de entrega.
- **Posibles mejoras:** backend real con persistencia, autenticación, migración a TypeScript, accesibilidad auditada y tests end-to-end (Cypress o Playwright).

## Licencia

MIT — ver [LICENSE](./LICENSE).
