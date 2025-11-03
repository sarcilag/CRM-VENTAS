# CRM de Ventas

Sistema de gestión de leads y conversión a prospectos con validaciones automatizadas.

🔗 **Demo en vivo**: [https://santiago-arcilag.github.io/CRM-VENTAS/#/](https://santiago-arcilag.github.io/CRM-VENTAS/#/)

## 🚀 Tecnologías

- **React 19** con JavaScript (sin TypeScript)
- **Vite** como build tool
- **TailwindCSS 3.4** para estilos (sin frameworks CSS)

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

## 🏃 Ejecutar el Proyecto

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.
