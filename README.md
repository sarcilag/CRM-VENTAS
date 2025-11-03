# CRM de Ventas

Sistema de gestión de leads y conversión a prospectos con validaciones automatizadas.

🔗 **Demo en vivo**: [https://santiago-arcilag.github.io/CRM-VENTAS/#/](https://santiago-arcilag.github.io/CRM-VENTAS/#/)

## 🚀 Tecnologías

- **React 19** con JavaScript (sin TypeScript)
- **Vite 7** como build tool
- **TailwindCSS 3.4** para estilos (sin frameworks CSS)
- **lucide-react** para iconografía
- **framer-motion** para animaciones
- **react-router-dom** para navegación (HashRouter para GitHub Pages)

## 📝 Decisiones de Desarrollo

### Fase 1: Inicialización del Proyecto
- ✅ Usar JavaScript en lugar de TypeScript para simplicidad
- ✅ Configurar TailwindCSS v3.4 (compatible con PostCSS)
- ✅ Configurar alias `@` en Vite para imports limpios
- ✅ Puerto 3000 para desarrollo

### Fase 2: Estructura Base
- ✅ Crear componente `Header` simple para verificar TailwindCSS
- ✅ Estructura de carpetas: `components/`, `data/`, `styles/`
- ✅ Datos mock con 2 leads de ejemplo
- ✅ Componente `LeadList` para mostrar leads en cards

### Fase 3: Sistema de Validaciones
- ✅ Agregar botón "Validar" a cada lead
- ✅ Crear servicio de validaciones simuladas (3 funciones async)
- ✅ Mostrar estado "Validando..." con botón deshabilitado
- ✅ Ejecutar validaciones en paralelo (registro + antecedentes)
- ✅ Mostrar resultados de cada validación en tiempo real
- ✅ Ejecutar validación de score solo si las 2 primeras pasan
- ✅ Convertir lead a prospecto automáticamente si todas pasan

### Fase 4: Gestión de Prospectos
- ✅ Crear componente ProspectList
- ✅ Mostrar leads y prospectos en columnas separadas
- ✅ Mover lead a prospectos al aprobar validaciones

### Fase 5: Detalles de Leads y Prospectos
- ✅ Crear componente LeadDetails expandible
- ✅ Crear componente ProspectDetails expandible
- ✅ Mostrar información completa (fecha nacimiento, ID, email, estado)
- ✅ Mostrar historial de validaciones con íconos
- ✅ Botones para expandir/colapsar detalles en ambas listas

### Fase 6: Notificaciones Toast
- ✅ Crear componente Toast personalizado (sin librerías)
- ✅ Sistema de auto-dismiss después de 4 segundos
- ✅ Animación de slide-in con CSS puro
- ✅ Notificación al iniciar validación
- ✅ Notificación de éxito al aprobar todas las validaciones
- ✅ Notificación de error al rechazar validaciones
- ✅ Notificación al convertir lead a prospecto

### Fase 7: Mejoras de Estilos CSS
- ✅ Diseño minimalista y limpio
- ✅ Cards con bordes sutiles
- ✅ Header blanco con logo
- ✅ Avatares circulares con iniciales
- ✅ Sistema de tabs para alternar entre Leads y Prospectos
- ✅ Panel de detalles a la derecha (placeholder)
- ✅ Transiciones suaves en todos los elementos interactivos

### Fase 8: Refinamiento UX
- ✅ Cambiar de expansión inline a panel lateral de detalles
- ✅ Agregar iconos lucide-react en toda la aplicación
- ✅ Click-to-select pattern para leads y prospectos
- ✅ Border de color (azul/verde) para items seleccionados
- ✅ Mejorar datos mock (agregar teléfono, fechas)
- ✅ Soporte para múltiples validaciones simultáneas
- ✅ Fix: limpiar panel de detalles cuando lead se convierte
- ✅ Auto-switch a tab de prospectos después de conversión (2s delay)
- ✅ Mejorar tasas de éxito de validación (83% total)

### Fase 9: Dark Mode
- ✅ Implementar React Context para tema (ThemeContext)
- ✅ Toggle de tema en Header (Moon/Sun icons)
- ✅ Persistencia en localStorage
- ✅ Inline script en index.html para prevenir flash
- ✅ Clases dark: en todos los componentes
- ✅ Gradientes y colores optimizados para dark mode

### Fase 10: Rediseño de DetailPanel
- ✅ Diseñar vista de Lead con campos estilo card
- ✅ Diseñar vista de Prospecto con score visualization
- ✅ Agregar barra de progreso para score (0-100%)
- ✅ Mostrar rangos de score (Básico 60-74, Bueno 75-89, Excelente 90-100)
- ✅ Sección de estado de validaciones con checkmarks
- ✅ Avatar con iniciales en ambas vistas

### Fase 11: Componentización
- ✅ Extraer DetailPanel en componentes separados
- ✅ Crear ProspectDetails.jsx (vista completa de prospecto)
- ✅ Crear LeadDetails.jsx (vista completa de lead)
- ✅ Refactorizar DetailPanel como wrapper simple
- ✅ Crear componentes comunes reutilizables:
  - `Avatar.jsx` - Avatar circular con iniciales (2 tamaños, 2 colores)
  - `InfoField.jsx` - Campo de información con icono (2 tamaños)
- ✅ Reducir código duplicado en ~100 líneas

### Fase 12: Experiencia de Usuario
- ✅ Pantalla de carga inicial (LoadingScreen)
- ✅ Animaciones con framer-motion (logo, título, spinner, progress bar)
- ✅ Gradiente azul de fondo, duración 3 segundos
- ✅ Versión 1.0.0 mostrada en loading
- ✅ Página 404 personalizada (NotFound)
- ✅ Animaciones de entrada en página 404
- ✅ Botones de navegación (volver atrás, ir al inicio)
- ✅ Favicon personalizado (icono Users de lucide)

### Fase 13: Deployment
- ✅ Configurar GitHub Pages
- ✅ Workflow de GitHub Actions para build y deploy
- ✅ Cambiar a HashRouter para compatibilidad con GitHub Pages
- ✅ Configurar base URL en vite.config.js (`/CRM-VENTAS/`)
- ✅ Deploy exitoso en https://santiago-arcilag.github.io/CRM-VENTAS/#/
- ✅ Pipeline de linting con GitHub Actions
- ✅ Meta tags Open Graph y Twitter Card para compartir

### Fase 14: Búsqueda y Filtrado
- ✅ Componente SearchBar reutilizable
- ✅ Custom hook `useSearch` para lógica de filtrado
- ✅ Búsqueda en tiempo real (sin delay)
- ✅ Filtrado por nombre completo, email o ID
- ✅ Case-insensitive search
- ✅ Mensajes contextuales (sin resultados vs lista vacía)
- ✅ Botón de limpiar búsqueda (icono X)
- ✅ Icono de búsqueda (lupa)
- ✅ Integrado en LeadList y ProspectList
- ✅ Optimización con useMemo

### Fase 15: Copy to Clipboard
- ✅ Custom hook `useCopyToClipboard` para lógica de copiado
- ✅ Integración con sistema de notificaciones (toast)
- ✅ Botón de copiar email en LeadList y ProspectList
- ✅ Icono de Copy (lucide-react)
- ✅ Manejo de errores con toast de error
- ✅ stopPropagation para evitar selección del item
- ✅ Simplificación de código siguiendo principio DRY

### Fase 16: Refactorización de App.jsx
- ✅ Custom hook `useToast` para gestión de notificaciones
- ✅ Custom hook `useLoadingScreen` para pantalla de carga
- ✅ Custom hook `useLeadConversion` para lógica de conversión
- ✅ Reducción de ~45 líneas en App.jsx
- ✅ Separación de responsabilidades (SRP)
- ✅ Hooks reutilizables y testeables
- ✅ Código más limpio y mantenible

### Fase 17: Context API para Estado Global
- ✅ Crear `CRMContext` para gestión centralizada de datos
- ✅ Mover estado de leads y prospects al contexto
- ✅ Mover estado de selección (selectedLead, selectedProspect) al contexto
- ✅ Mover activeTab al contexto
- ✅ Función convertToProspect en el contexto
- ✅ Hook `useCRM` para acceso fácil al contexto
- ✅ Eliminar prop drilling en toda la aplicación
- ✅ Arquitectura más escalable y mantenible

### Fase 18: Eliminación Total de Prop Drilling
- ✅ Crear `ToastContext` para notificaciones globales
- ✅ Hook `useToastContext` para acceso a toasts
- ✅ Actualizar LeadList para usar contextos (sin props)
- ✅ Actualizar ProspectList para usar contextos (sin props)
- ✅ Actualizar Tabs para usar contexto CRM (sin props)
- ✅ Actualizar DetailPanel para usar contexto CRM (sin props)
- ✅ App.jsx reducido de 90 a 51 líneas (~43% reducción)
- ✅ Componentes totalmente desacoplados y autocontenidos
- ✅ Cero props pasados entre componentes

### Fase 19: Reorganización de Arquitectura de Componentes
- ✅ Crear estructura de carpetas por dominio/funcionalidad
- ✅ `components/layout/` - Header, LoadingScreen, NotFound
- ✅ `components/leads/` - LeadList, LeadDetails
- ✅ `components/prospects/` - ProspectList, ProspectDetails
- ✅ `components/shared/` - SearchBar, ValidationStatus, DetailPanel
- ✅ `components/tabs/` - Tabs, TabContent
- ✅ `components/toast/` - Toast, ToastContainer
- ✅ Actualizar todos los imports en 10+ archivos
- ✅ Arquitectura escalable y mantenible por dominios

## 🎨 Decisiones de Arquitectura

### Gestión de Estado
- **useState** para estado local de componentes
- **React Context** (ThemeContext) para dark mode global
- **localStorage** para persistencia de preferencias de usuario

### Validaciones
- **Paralelas**: Registry + Judicial (Promise.all)
- **Secuencial**: Score solo si las 2 primeras pasan
- **Tasas de éxito**: 90% registry, 95% judicial, 97.5% score

### Routing
- **HashRouter** en lugar de BrowserRouter
- Razón: GitHub Pages no soporta rutas del lado del servidor
- URLs con hash: `/#/` para home, `/#/cualquier-cosa` para 404

### Búsqueda
- **Custom Hook**: useSearch encapsula lógica de filtrado
- **useMemo**: Optimiza rendimiento evitando recálculos innecesarios
- **Campos de búsqueda**: firstName, lastName, email, nationalId
- **Algoritmo**: Búsqueda por inclusión de substring, case-insensitive

### Clipboard
- **Custom Hook**: useCopyToClipboard maneja copiado y notificaciones
- **Clipboard API**: navigator.clipboard.writeText para copiar texto
- **Toast Integration**: Notificaciones de éxito/error automáticas
- **DRY Principle**: Lógica centralizada en hook, componentes simplificados

### Custom Hooks Arquitectura
- **useToast**: Gestión centralizada de sistema de notificaciones
- **useLoadingScreen**: Manejo de pantalla de carga con timer configurable
- **useCopyToClipboard**: Operaciones de clipboard con feedback
- **useSearch**: Filtrado y búsqueda en tiempo real
- **Beneficios**: Código reutilizable, testeable, y siguiendo Single Responsibility Principle

### Context API
- **CRMContext**: Estado global para leads, prospects, y selecciones
- **ToastContext**: Sistema de notificaciones global
- **Provider Pattern**: CRMProvider y ToastProvider envuelven la aplicación
- **Custom Hooks**: useCRM() y useToastContext() para acceso al contexto
- **Cero Prop Drilling**: Componentes acceden directamente al estado global
- **Estado Centralizado**: leads, prospects, selectedLead, selectedProspect, activeTab
- **Acciones Centralizadas**: convertToProspect, addToast definidas en un solo lugar
- **Composición de Providers**: Múltiples contextos trabajando juntos

### Componentes Reutilizables
- Patrón de composición para reducir duplicación
- Componentes en `components/common/` para elementos compartidos
- Props con variants (size, color) para flexibilidad
- Custom hooks en `hooks/` para lógica compartida

### Dark Mode
- Class-based (`dark:` prefix en Tailwind)
- Inline script para evitar flash on load
- Sistema de preferencias del OS como fallback

## 🏃 Ejecutar el Proyecto

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🔍 Preview de Pull Requests

Este proyecto incluye despliegues automáticos de preview para pull requests usando **GitHub Actions y GitHub Pages**, permitiendo revisar y probar los cambios antes de hacer merge.

### Funcionamiento

Cada pull request se despliega automáticamente a un subdirectorio único en GitHub Pages:

- **Producción**: `https://santiago-arcilag.github.io/CRM-VENTAS/`
- **PR Preview**: `https://santiago-arcilag.github.io/CRM-VENTAS/pr-{número}/`

### Características

✅ **Sin configuración necesaria**: Funciona automáticamente con GitHub Actions
✅ **Sin costos adicionales**: Todo se despliega en GitHub Pages
✅ **Comentarios automáticos**: El bot comenta en cada PR con la URL de preview
✅ **Actualización automática**: Cada push actualiza el preview
✅ **Limpieza automática**: Los previews se eliminan al cerrar el PR

### Uso

1. **Crea un Pull Request** normalmente
2. **Espera ~2-3 minutos** mientras GitHub Actions construye el preview
3. **Visita la URL** que el bot comenta en el PR
4. **Haz cambios** → el preview se actualiza automáticamente
5. **Cierra el PR** → el preview se elimina automáticamente

### URL de Preview

Cada PR tiene una URL única basada en su número:

```
https://santiago-arcilag.github.io/CRM-VENTAS/pr-123/
```

Donde `123` es el número del pull request.

📖 **Guía detallada:** Ver [PREVIEW_SETUP.md](./PREVIEW_SETUP.md) para más información sobre el funcionamiento interno y troubleshooting.

### Tecnología

- **GitHub Actions** (`.github/workflows/pr-preview.yml`): Automatiza el build y deploy
- **GitHub Pages** (branch `gh-pages`): Hospeda los previews
- **Vite**: Configura dinámicamente el base path según el PR

### Variables de Entorno

El proyecto usa `VITE_BASE` para configurar la base URL:
- **GitHub Pages**: `/CRM-VENTAS/` (producción)
- **Preview Deployments**: `/` (Netlify/Vercel/Cloudflare)

Esto se configura automáticamente en cada workflow.

**Nota:** Solo necesitas configurar UNA de las tres opciones. Elige la que prefieras según tus necesidades.
