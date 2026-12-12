# Control Diario — PWA Privada

Interfaz móvil instalable (PWA) vacía y libre de datos personales para desplegar en **GitHub Pages**.

## Archivos incluidos
- `index.html`: Aplicación web móvil (sin datos personales ni URLs privadas embebidas).
- `manifest.json` + `icon.svg`: Configuración para instalar la app en Android e iOS.
- `sw.js`: Service Worker para abrir la interfaz sin conexión.
- `.gitignore`: Bloquea archivos `.xlsx`, `.csv` y respaldos `.json` para proteger tu privacidad.

## Despliegue en GitHub Pages
1. Sube estos archivos a la raíz de tu repositorio en GitHub.
2. Ve a **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root)** y guarda.
3. Abre la URL generada desde tu celular, vincula tu acceso con tu código QR o tus credenciales de Apps Script, y selecciona **Agregar a pantalla de inicio / Instalar app**.
