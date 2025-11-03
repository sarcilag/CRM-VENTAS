# Guía de Configuración: Preview de Pull Requests

Esta guía te ayudará a configurar los despliegues automáticos de preview para pull requests.

## ⚡ Inicio Rápido (5 minutos)

**Si quieres empezar YA**, sigue estos pasos para Netlify (la opción más simple):

1. Crea cuenta gratis en [Netlify](https://www.netlify.com)
2. Crea un nuevo site vacío y copia el **Site ID**
3. Genera un **Personal Access Token** en [User Settings](https://app.netlify.com/user/applications#personal-access-tokens)
4. En GitHub, ve a **Settings > Secrets > Actions** y agrega:
   - `NETLIFY_AUTH_TOKEN` = tu token
   - `NETLIFY_SITE_ID` = tu site ID
5. ¡Listo! El archivo `.github/workflows/netlify-preview.yml` ya está configurado

---

## 📋 Requisitos Previos

- Acceso administrativo al repositorio de GitHub
- Cuenta en Netlify, Vercel, o Cloudflare Pages (todas tienen planes gratuitos)

## 🎯 Elige tu Plataforma

### Comparación Rápida

| Plataforma | Dificultad | Velocidad | Comentario Auto | Recomendado para |
|------------|------------|-----------|-----------------|------------------|
| **Netlify** | ⭐ Fácil | ⚡ Rápido | ✅ Sí | Principiantes |
| **Vercel** | ⭐⭐ Media | ⚡⚡ Muy rápido | ➕ Manual | Proyectos Vite |
| **Cloudflare Pages** | ⭐⭐ Media | ⚡⚡⚡ Ultrarrápido | ➕ Manual | Escala global |

---

## 🟦 Opción 1: Netlify (Recomendado para empezar)

### Paso 1: Crear Cuenta en Netlify

1. Ve a [netlify.com](https://www.netlify.com)
2. Haz clic en "Sign up" (puedes usar tu cuenta de GitHub)
3. Completa el registro

### Paso 2: Crear un Nuevo Site

1. En el dashboard de Netlify, haz clic en "Add new site"
2. Selecciona "Import an existing project" o "Deploy manually"
3. No es necesario configurar nada, solo necesitamos obtener el Site ID
4. Guarda el Site ID que aparece en Site Settings > General > Site details

### Paso 3: Obtener el Authentication Token

1. Ve a [User Settings > Applications](https://app.netlify.com/user/applications#personal-access-tokens)
2. Haz clic en "New access token"
3. Dale un nombre descriptivo como "GitHub Actions - CRM VENTAS"
4. Copia el token (¡guárdalo en un lugar seguro, no se volverá a mostrar!)

### Paso 4: Configurar GitHub Secrets

1. Ve al repositorio en GitHub
2. Haz clic en **Settings** > **Secrets and variables** > **Actions**
3. Haz clic en "New repository secret"
4. Agrega los siguientes secrets:

   **Secret 1:**
   - Name: `NETLIFY_AUTH_TOKEN`
   - Value: El token que copiaste en el Paso 3

   **Secret 2:**
   - Name: `NETLIFY_SITE_ID`
   - Value: El Site ID que obtuviste en el Paso 2

### Paso 5: Verificar el Workflow

1. El archivo `.github/workflows/netlify-preview.yml` ya está configurado
2. Crea un pull request de prueba para verificar que funciona
3. En unos minutos, verás un comentario automático con la URL de preview

## 🔶 Opción 2: Vercel

### Paso 1: Instalar Vercel CLI

```bash
npm install -g vercel
```

### Paso 2: Inicializar el Proyecto en Vercel

```bash
cd /ruta/al/proyecto
vercel
```

Sigue las instrucciones en pantalla:
- Login con tu cuenta
- Conecta el proyecto
- Acepta la configuración por defecto

### Paso 3: Obtener el Token

```bash
vercel tokens create
```

Dale un nombre como "GitHub Actions" y copia el token generado.

### Paso 4: Configurar GitHub Secret

1. Ve al repositorio en GitHub
2. Settings > Secrets and variables > Actions
3. New repository secret:
   - Name: `VERCEL_TOKEN`
   - Value: El token que copiaste

### Paso 5: Verificar el Workflow

El archivo `.github/workflows/preview.yml` ya está configurado.

## 🟧 Opción 3: Cloudflare Pages

### Paso 1: Crear Cuenta en Cloudflare

1. Ve a [cloudflare.com](https://www.cloudflare.com)
2. Crea una cuenta gratuita
3. Ve a la sección "Pages" en el dashboard

### Paso 2: Obtener Credenciales

1. **Account ID**: 
   - Ve a Pages > Overview
   - Copia tu Account ID que aparece en la URL o en los detalles

2. **API Token**:
   - Ve a [API Tokens](https://dash.cloudflare.com/profile/api-tokens)
   - Clic en "Create Token"
   - Usa la plantilla "Edit Cloudflare Workers"
   - O crea un token personalizado con permisos para Cloudflare Pages

### Paso 3: Configurar GitHub Secrets

1. Ve a Settings > Secrets and variables > Actions
2. Agrega los siguientes secrets:

   **Secret 1:**
   - Name: `CLOUDFLARE_API_TOKEN`
   - Value: El API token que creaste

   **Secret 2:**
   - Name: `CLOUDFLARE_ACCOUNT_ID`
   - Value: Tu Account ID

### Paso 4: Crear el Proyecto en Cloudflare Pages

1. En Cloudflare Dashboard, ve a Pages
2. Crea un nuevo proyecto llamado `crm-ventas`
3. Puedes conectarlo con GitHub o dejarlo vacío (el workflow lo manejará)

### Paso 5: (Opcional) Configurar Nombre del Proyecto

Si quieres usar un nombre diferente a `crm-ventas`:

1. Ve a Settings > Variables > Variables
2. Agrega una nueva variable:
   - Name: `CLOUDFLARE_PROJECT_NAME`
   - Value: `tu-nombre-de-proyecto`

El workflow usará `crm-ventas` por defecto si no configuras esta variable.

### Paso 6: Verificar el Workflow

El archivo `.github/workflows/cloudflare-preview.yml` ya está configurado.

---

## ✅ Probando el Sistema

### Flujo de Trabajo

```
1. Developer crea/actualiza PR
   ↓
2. GitHub Actions detecta el PR
   ↓
3. Workflow ejecuta: npm ci → npm run build
   ↓
4. Deploy a plataforma elegida (Netlify/Vercel/Cloudflare)
   ↓
5. Bot comenta en el PR con URL de preview
   ↓
6. Equipo revisa cambios en URL de preview
   ↓
7. Nuevos commits → preview se actualiza automáticamente
```

### Ejemplo de Comentario en PR

Cuando el workflow se ejecute exitosamente, verás un comentario como este:

```markdown
🚀 Preview Deployment Ready!

Your pull request has been deployed to a preview environment.

Preview URL: https://crm-ventas-pr-42.netlify.app

This preview will be automatically updated when you push new commits to this PR.
```

### Pasos para Probar

1. Crea un nuevo branch: `git checkout -b test-preview`
2. Haz un cambio pequeño en el código
3. Commit y push: `git commit -am "Test preview" && git push origin test-preview`
4. Crea un Pull Request en GitHub
5. Espera unos minutos
6. Verás un comentario con la URL de preview: `🚀 Preview Deployment Ready!`

## 🔧 Gestión de Workflows

### Activar Solo el Workflow que Necesitas

El repositorio incluye tres workflows de preview. **Solo necesitas uno activo**. Para desactivar los que no uses:

**Opción A: Renombrar el archivo** (Recomendado)
```bash
# Si usas Netlify, desactiva Vercel y Cloudflare
mv .github/workflows/preview.yml .github/workflows/preview.yml.disabled
mv .github/workflows/cloudflare-preview.yml .github/workflows/cloudflare-preview.yml.disabled
```

**Opción B: Eliminar los workflows no usados**
```bash
# Elimina los workflows que no necesites
rm .github/workflows/preview.yml
rm .github/workflows/cloudflare-preview.yml
```

**Opción C: Desactivar vía GitHub**
- Ve a Actions > Workflows
- Selecciona el workflow
- Clic en "..." > "Disable workflow"

### Reactivar un Workflow

Si renombraste a `.disabled`, solo quita esa extensión:
```bash
mv .github/workflows/netlify-preview.yml.disabled .github/workflows/netlify-preview.yml
```

---

## 🐛 Troubleshooting

### El workflow no se ejecuta

- Verifica que el archivo `.github/workflows/netlify-preview.yml` o `preview.yml` existe
- Revisa la pestaña "Actions" en GitHub para ver errores

### Error de autenticación

- Verifica que los secrets estén configurados correctamente
- Asegúrate de que el token no haya expirado

### El build falla

- Ejecuta `npm run build` localmente para verificar que no hay errores
- Revisa los logs en la pestaña Actions de GitHub

## ❓ Preguntas Frecuentes (FAQ)

### ¿Cuál plataforma debo elegir?

- **Netlify**: Mejor para principiantes, configuración más simple
- **Vercel**: Excelente si ya usas Vercel para otros proyectos
- **Cloudflare Pages**: Mejor rendimiento global, ideal para audiencias internacionales

### ¿Puedo tener múltiples workflows activos?

Sí, pero no es recomendado. Esto creará múltiples previews del mismo PR en diferentes plataformas, lo cual es innecesario. Elige uno y desactiva los demás.

### ¿Los previews consumen mi plan gratuito?

Todas las plataformas mencionadas tienen planes gratuitos generosos que incluyen:
- **Netlify**: 100 GB bandwidth/mes, builds ilimitados
- **Vercel**: 100 GB bandwidth/mes, 6000 minutos de build/mes
- **Cloudflare Pages**: Ancho de banda ilimitado, 500 builds/mes

Un proyecto como este está muy por debajo de estos límites.

### ¿Los previews son públicos?

Sí, cualquiera con el URL puede acceder al preview. Si necesitas previews privados, investiga las opciones de password protection de cada plataforma.

### ¿Qué pasa cuando se cierra el PR?

El preview deployment generalmente se mantiene activo por un tiempo (30-90 días dependiendo de la plataforma), pero no recibirá más actualizaciones.

### ¿Puedo usar mi propio dominio para previews?

Sí, todas las plataformas permiten configurar dominios personalizados, pero esto requiere configuración adicional en la plataforma respectiva.

### ¿El workflow falla en el primer PR?

Es normal si no has configurado los secrets aún. Una vez configurados, crea un nuevo commit en el PR y el workflow se ejecutará automáticamente.

## ✔️ Checklist de Verificación

Antes de crear tu primer PR de prueba, verifica:

- [ ] Has creado cuenta en la plataforma elegida (Netlify/Vercel/Cloudflare)
- [ ] Has obtenido las credenciales necesarias (tokens, IDs)
- [ ] Has agregado los secrets en GitHub (Settings > Secrets > Actions)
- [ ] El archivo de workflow correspondiente existe en `.github/workflows/`
- [ ] Has desactivado o eliminado los workflows que no usarás
- [ ] El proyecto construye sin errores: `npm run build`

Una vez verificado todo, crea un PR de prueba y espera el comentario con el preview URL.

---

## 📝 Notas

- Los preview deployments se actualizan automáticamente con cada push al PR
- Las URLs de preview permanecen activas hasta que se cierre el PR
- No afectan el despliegue principal en GitHub Pages
- **Solo necesitas configurar UNA de las tres opciones** (elige la que prefieras)
- Puedes desactivar workflows que no uses renombrando el archivo (ej: `netlify-preview.yml.disabled`)

## 🔗 Enlaces Útiles

- [Documentación de Netlify](https://docs.netlify.com)
- [Documentación de Vercel](https://vercel.com/docs)
- [Documentación de Cloudflare Pages](https://developers.cloudflare.com/pages)
- [GitHub Actions](https://docs.github.com/en/actions)
