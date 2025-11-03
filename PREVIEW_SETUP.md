# Guía de Configuración: Preview de Pull Requests en GitHub Pages

Esta guía explica cómo funciona el sistema de preview automático para pull requests usando GitHub Actions y GitHub Pages.

## 🎯 Cómo Funciona

El sistema despliega automáticamente cada pull request a un subdirectorio único en GitHub Pages, permitiendo revisar los cambios antes de hacer merge.

### Arquitectura

- **Branch principal (`master`)**: Se despliega a `https://santiago-arcilag.github.io/CRM-VENTAS/`
- **Pull Requests**: Cada PR se despliega a `https://santiago-arcilag.github.io/CRM-VENTAS/pr-{número}/`
- **Branch `gh-pages`**: Almacena todos los archivos estáticos (producción + previews)

### Flujo Automático

```
1. Developer crea/actualiza PR
   ↓
2. GitHub Actions se activa automáticamente
   ↓
3. Workflow ejecuta: npm ci → npm run build
   ↓
4. Build se configura con base path /CRM-VENTAS/pr-{número}/
   ↓
5. Archivos se copian al branch gh-pages en carpeta pr-{número}/
   ↓
6. Bot comenta en el PR con URL de preview
   ↓
7. Nuevos commits → preview se actualiza automáticamente
   ↓
8. PR se cierra → preview se limpia automáticamente
```

## ⚙️ Configuración (Ya está lista)

**¡No necesitas configurar nada!** El workflow ya está incluido en `.github/workflows/pr-preview.yml` y funciona automáticamente con:

- ✅ **Permisos de GitHub Actions** (ya configurados en el workflow)
- ✅ **Branch `gh-pages`** (se crea automáticamente si no existe)
- ✅ **GITHUB_TOKEN** (provisto automáticamente por GitHub Actions)

### Requisitos Únicos

El repositorio debe tener GitHub Pages habilitado con source en el branch `gh-pages`. Esto ya debería estar configurado si el sitio principal funciona.

Si necesitas verificar:
1. Ve a **Settings** > **Pages**
2. Confirma que "Source" está en "Deploy from a branch"
3. Confirma que el branch es `gh-pages` y la carpeta es `/ (root)`

## 🚀 Uso

### Para Desarrolladores

1. **Crea un Pull Request** normalmente
2. **Espera ~2-3 minutos** mientras GitHub Actions construye el preview
3. **Encuentra la URL** en el comentario automático del bot
4. **Haz cambios** → el preview se actualiza con cada push
5. **Cierra el PR** → el preview se elimina automáticamente

### URL de Preview

Cada PR tiene una URL única:
```
https://santiago-arcilag.github.io/CRM-VENTAS/pr-123/
```

Donde `123` es el número del pull request.

## 📋 Ejemplo de Comentario

Cuando el workflow se ejecute, verás un comentario como:

```markdown
🚀 Preview Deployment Ready!

Tu pull request ha sido desplegado a un ambiente de pruebas en GitHub Pages.

Preview URL: https://santiago-arcilag.github.io/CRM-VENTAS/pr-42/

Este preview se actualizará automáticamente cuando hagas push de nuevos commits a este PR.

---
Desplegado con GitHub Actions a GitHub Pages
```

## 🔄 Actualización del Preview

El preview se actualiza automáticamente cuando:
- Haces push de nuevos commits al PR
- Sincronizas el PR con la rama base

No necesitas hacer nada manualmente.

## 🧹 Limpieza Automática

Cuando cierras un PR (merge o cerrado sin merge):
1. El workflow de limpieza se ejecuta automáticamente
2. Elimina la carpeta `pr-{número}/` del branch `gh-pages`
3. Comenta en el PR confirmando la limpieza

## ❓ Preguntas Frecuentes

### ¿Necesito configurar secretos o tokens?

No. El workflow usa `GITHUB_TOKEN` que GitHub proporciona automáticamente.

### ¿Los previews son públicos?

Sí, cualquiera con el URL puede acceder. GitHub Pages es público por defecto en repositorios públicos.

### ¿Cuántos previews puedo tener?

Tantos como PRs abiertos tengas. Cada PR tiene su propio subdirectorio.

### ¿Afecta al sitio de producción?

No. Los previews están en subdirectorios separados (`/pr-{número}/`) y no afectan la raíz (`/`).

### ¿Qué pasa si el workflow falla?

Revisa los logs en la pestaña **Actions** del repositorio. Los errores comunes incluyen:
- Errores de build (verifica que `npm run build` funcione localmente)
- Permisos insuficientes (verifica la configuración de GitHub Pages)

### ¿Puedo desactivar los previews?

Sí, simplemente:
1. Renombra `.github/workflows/pr-preview.yml` a `pr-preview.yml.disabled`
2. O elimina el archivo completamente

### ¿Cómo pruebo el sistema?

1. Crea un branch de prueba: `git checkout -b test-preview`
2. Haz un cambio pequeño (ej: edita el README)
3. Haz commit y push: `git push origin test-preview`
4. Crea un Pull Request en GitHub
5. Espera el comentario con la URL de preview
6. Visita la URL para ver tu cambio

## 🐛 Troubleshooting

### El workflow no se ejecuta

- Verifica que el archivo `.github/workflows/pr-preview.yml` existe
- Revisa que GitHub Actions esté habilitado en Settings > Actions

### Error 404 al visitar el preview URL

- Espera unos minutos, GitHub Pages puede tardar en actualizar
- Verifica que el workflow terminó exitosamente en la pestaña Actions
- Confirma que GitHub Pages está habilitado en el repositorio

### El build falla

- Ejecuta `npm run build` localmente para reproducir el error
- Revisa los logs detallados en Actions > workflow > job

### No veo el comentario del bot

- Verifica los permisos del workflow (debe tener `pull-requests: write`)
- Revisa los logs del step "Comment PR with preview URL"

## 📊 Ventajas de este Enfoque

✅ **Sin costos adicionales**: Todo en GitHub, sin servicios externos
✅ **Sin configuración de secretos**: Usa credenciales nativas de GitHub
✅ **Limpieza automática**: Los previews se eliminan al cerrar PRs
✅ **URLs consistentes**: Siempre `github.io/CRM-VENTAS/pr-{número}/`
✅ **Mismo dominio**: Previews en el mismo dominio que producción
✅ **Integración nativa**: Usa GitHub Actions y GitHub Pages

## 🔗 Referencias

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Script Action](https://github.com/actions/github-script)
