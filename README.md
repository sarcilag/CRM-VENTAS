# CRM de Ventas

Aplicación frontend para gestionar un pipeline comercial, calificar leads con validaciones en paralelo y consultar métricas de conversión. Está construida con React 19, Vite y Tailwind CSS.

Demo en vivo: [sarcilag.github.io/CRM-VENTAS](https://sarcilag.github.io/CRM-VENTAS/)

## Qué incluye

El workspace se organiza en tres vistas (Leads, Prospectos calificados y Analítica del pipeline) sobre un resumen de cuatro indicadores: leads activos, prospectos calificados, tasa de conversión con score promedio y valor total estimado en USD.

En el flujo de calificación, Registro Nacional y Antecedentes Judiciales se ejecutan en paralelo con medición real de latencia en milisegundos. Si ambas verificaciones aprueban, se calcula un score de 0 a 100 con desglose de cuatro factores: registro nacional (30 pts), antecedentes (25 pts), valor estimado del deal (25 pts) y completitud del perfil (20 pts). Cuando el puntaje supera 60, el lead pasa a prospecto calificado.

Además del flujo de validación, la aplicación permite buscar en tiempo real por nombre, empresa, correo o ID, filtrar por canal de origen (`Inbound`, `Referral`, `Outbound`, `Event`), ordenar por recencia, valor, nombre o score, registrar nuevos leads, copiar datos de contacto con confirmación toast, agregar notas al historial de cada contacto y exportar los prospectos calificados a CSV.

Todo el estado del pipeline (leads, prospectos, notas y modo de validación) se guarda en `localStorage` bajo la clave `crm_ventas_state_v2`. El botón "Restaurar demo" devuelve el dataset inicial en cualquier momento.

## Modo determinista y modo aleatorio

En la barra superior hay un selector para elegir cómo responde el motor simulado en `src/services/validationService.js`:

- Modo determinista (activo por defecto): pensado para revisar la demo de forma predecible. Los leads válidos aprueban las verificaciones y muestran un puntaje calculado directamente sobre sus datos. El lead `pedro.invalido@example.com` falla a propósito en Registro Nacional para probar el estado de rechazo y el reintento.
- Modo aleatorio: introduce variabilidad estadística en las respuestas de los servicios externos y en la ponderación del score.

## Stack

- React 19 + Vite 7 (JavaScript)
- Tailwind CSS 3.4, lucide-react y framer-motion
- React Router 7 con `HashRouter` para despliegue en GitHub Pages
- Vitest, Testing Library y `jsdom` para pruebas unitarias

## Instalación y uso local

Requisitos: Node.js LTS y npm.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera dist/ con base /CRM-VENTAS/
npm run preview    # sirve el build de producción
```

## Pruebas y lint

```bash
npm run lint
npm run test:run       # Vitest en modo CI
npm run test:ui        # interfaz de Vitest
npm run test:coverage
```

Las pruebas cubren componentes compartidos (`Avatar`, `InfoField`), contextos (`ThemeContext`, `CRMContext`), el hook `useLoadingScreen` y el motor de calificación (`validationService`). El archivo de setup vive en `src/test/setup.js`.

## CI/CD

El workflow `.github/workflows/main.yml` corre en cada push a `master`:

1. `npm run lint` y `npm run test:run` en paralelo.
2. `npm run build` y despliegue de `dist/` a GitHub Pages si ambos trabajos pasan.

## Estructura del proyecto

```text
src/
├── components/
│   ├── analytics/     # PipelineAnalytics (embudo, score, canales y feed)
│   ├── common/        # Avatar, InfoField y sus tests
│   ├── dashboard/     # PipelineKPIs
│   ├── layout/        # Header, NotFound
│   ├── leads/         # LeadList, LeadDetails, AddLeadForm
│   ├── prospects/     # ProspectList, ProspectDetails
│   ├── shared/        # DetailPanel, SearchBar, ValidationStatus, ScoreBreakdownCard, ActivityTimeline
│   ├── tabs/          # Tabs, TabContent
│   └── toast/         # Toast, ToastContainer
├── context/           # CRMContext, ThemeContext, ToastContext y tests
├── data/              # mockData (dataset enriquecido y canales)
├── hooks/             # useSearch, useToast, useCopyToClipboard, useLoadingScreen
├── services/          # validationService y tests
├── utils/             # formatters (moneda, fechas, exportación CSV)
├── App.jsx
└── main.jsx
```

## Limitaciones actuales

- Las validaciones de registro, antecedentes y score se simulan en el cliente (`src/services/validationService.js`), sin integración con un backend real.
- La persistencia usa `localStorage` del navegador; al abrir la app en otro dispositivo se inicia con el dataset de demostración.
- `HashRouter` se mantiene para que las rutas funcionen sin configuración de servidor en GitHub Pages.

## Licencia

MIT. Ver [LICENSE](./LICENSE).
