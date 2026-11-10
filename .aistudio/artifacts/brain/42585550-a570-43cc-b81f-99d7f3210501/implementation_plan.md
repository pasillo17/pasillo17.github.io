# Corrección Definitiva de Despliegue en GitHub Pages — Pasillo17 Estudio

Este plan resuelve el problema de la pantalla en negro (`#04060C`) al abrir el link de GitHub Pages, asegurando que el workflow de compilación automática nunca falle por bloqueos de dependencias y que todas las rutas de scripts y recursos funcionen tanto en subdirectorios (`usuario.github.io/repo/`) como en dominios propios.

### User Review & Critical Decisions

> [!IMPORTANT]
> Basado en tus respuestas, nos enfocaremos en blindar el workflow de **GitHub Actions** y las **rutas relativas** del proyecto. Además, dejaremos una protección en el HTML inicial para que nunca pueda quedarse la pantalla vacía en negro.

- **Decisión Confirmada 1**: Corregir el flujo de compilación de GitHub Actions y estandarizar todas las rutas como relativas (`./`) para que carguen sin importar el nombre del repositorio.
- **Decisión Confirmada 2**: Como no estás seguro de qué opción está marcada en *Settings > Pages* de tu repositorio, el workflow dejará listos tanto el artefacto oficial de **GitHub Actions** como el archivo `.nojekyll` y la copia `404.html` para que el enrutador funcione en cualquier URL.

---

### 1. Overview & Core Concept

- **Qué resuelve**: Cuando abrís la web en GitHub Pages y se ve toda negra, el navegador está leyendo el color de fondo `#04060C` del documento HTML pero no logra ejecutar el bundle de React (ya sea porque `npm ci` falló en GitHub Actions al validar `package-lock.json` o porque la ruta del script principal usaba `/` absoluto en vez de `./` relativo al subdirectorio del repositorio).
- **Público Objetivo**: Artistas y clientes que entran al link de Pasillo17 desde Instagram, WhatsApp o celulares y necesitan que la página cargue al instante.
- **Valor Principal**: Carga inmediata y garantizada en GitHub Pages con toda la nueva estética editorial inspirada en Pinterest y la tipografía **Montserrat**.

---

### 2. User Experience & Visual Design

- **Flujo de Carga del Usuario**:
  1. El usuario abre el enlace de GitHub Pages desde el navegador o desde la bio de Instagram.
  2. El documento carga inmediatamente con la tipografía **Montserrat** y la estética de pósters en **Azul Eléctrico (`#0066FF`)**, **Negro Profundo (`#04060C`)** y **Blanco Hueso (`#EAEAE4`)**.
  3. Tanto la página principal (`/`) como las secciones internas (`#/trabajos`, `#/cursos` o enlaces con anclas) resuelven correctamente sin devolver error 404 ni pantalla en negro.
- **Identidad Visual y Tema (Preservado al 100%)**:
  - *Dirección Estética*: Pósters editoriales suizos de alto contraste inspirados en la referencia de Pinterest.
  - *Paleta de Colores*: Fondo principal `--background: #04060C`, acento `--primary: #0066FF` (Azul Eléctrico), contraste editorial `--accent: #EAEAE4` (Blanco Hueso), y detalles en `--gold: #FACC15` para el Plan Deluxe.
  - *Tipografía y Jerarquía*: **Montserrat** (`400` a `900 Black`) en toda la interfaz, con titulares compactos, numeración editorial (`01` a `07`), asteriscos geométricos (`*`) y marcas de agua gigantes al corte inferior.
- **Feedback Visual de Carga**: Mientras el script principal termina de hidratar o si la conexión móvil es lenta, el contenedor raíz muestra un indicador visual limpio de Pasillo17 en lugar de una pantalla negra vacía.

---

### 3. Key Product Decisions & Trade-Offs

- **Decisión 1: Reemplazar `npm ci` por `npm install` tolerante en GitHub Actions**
  - *Enfoque Elegido*: Usar `npm install --no-audit --no-fund` sin bloqueo estricto de caché en el paso de instalación del workflow.
  - *Por qué*: `npm ci` aborta toda la publicación en GitHub Actions ante cualquier mínima diferencia entre `package.json` y `package-lock.json`, dejando publicado un build viejo o roto. `npm install` garantiza que la acción siempre compile y publique la última versión.
  - *Alternativas Consideradas*: Regenerar manualmente el lockfile en cada cambio (descartado porque es propenso a fallar cuando el usuario edita desde distintas herramientas).
- **Decisión 2: Rutas Relativas (`./`) + `.nojekyll` + `404.html` en el Build**
  - *Enfoque Elegido*: Usar `./index.tsx` en el punto de entrada, mantener `base: './'` en el empaquetador y generar automáticamente `.nojekyll` y `404.html` dentro de la carpeta compilada.
  - *Por qué*: GitHub Pages aloja los repositorios en subcarpetas (`https://usuario.github.io/nombre-repo/`). Sin rutas relativas y sin `.nojekyll`, GitHub intenta buscar los archivos en la raíz del dominio (`https://usuario.github.io/assets/...`), causando error 404 y pantalla en negro.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Diagrama de Arquitectura de Despliegue y Enrutamiento**:

```
┌──────────────────────────────────────────────────────────────────────┐
│                     PUSH A RAMA MAIN / MASTER                        │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│                   GITHUB ACTIONS WORKFLOW (CI/CD)                    │
│  1. Checkout del código fuente                                       │
│  2. Setup Node 20 (sin bloqueo por lockfile desincronizado)          │
│  3. npm install + npm run build                                      │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│                ARTEFACTO COMPILADO (Carpeta de Salida)               │
│  ├── index.html (con rutas ./assets/* relativas + fallback visual)   │
│  ├── 404.html   (copia exacta para soportar rutas directas)          │
│  ├── .nojekyll  (evita que GitHub filtre archivos con guiones)       │
│  └── assets/    (JS y CSS empaquetados con Montserrat + Tailwind)    │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│                 SERVIDOR PÚBLICO DE GITHUB PAGES                     │
│  Renderiza App -> HashRouter -> Home / PlaylistPage / CoursesPage    │
└──────────────────────────────────────────────────────────────────────┘
```

- **Mapeo de Estado y Recuperación ante Errores**:
  - **Hidratación Segura del DOM**: El punto de entrada verifica la existencia del nodo raíz, monta la aplicación React y limpia automáticamente el estado de carga inicial.
  - **Enrutamiento Resiliente (`HashRouter`)**: Todas las navegaciones entre secciones (`#about`, `#portfolio`, `#comparador`, `#pricing`, `#quiz`) y páginas (`#/trabajos`, `#/cursos`) operan sobre hash relativo, evitando recargas de servidor en GitHub Pages.
