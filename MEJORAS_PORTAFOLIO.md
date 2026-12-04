# Mejoras del Portafolio Web — Versión 2.0

## 1. Resumen ejecutivo

Se realizó una evolución visual, técnica y de contenido del portafolio profesional de **Sergio Andrés Serrano Rivero** conservando estrictamente su identidad original (estética inspirada en Jujutsu Kaisen, paleta `#0D0D0D` / `#6C63FF` / `#8A2BE2`, tipografías **Outfit** y **JetBrains Mono**, estructura de secciones y soporte bilingüe ES/EN).

El portafolio pasó de enfocarse únicamente en un perfil Backend con textos genéricos y algunos errores funcionales a posicionarse claramente como **Desarrollador Junior Full Stack** (Tecnólogo en Desarrollo Computacional), alineado con la hoja de vida real, destacando los proyectos **MIDAS**, **NEXUS ODONTO** y **Agente SDR con IA** junto con los proyectos previos, incorporando la formación académica verificable y superando pruebas de compilación, consola, red y diseño responsive en seis resoluciones de referencia.

---

## 2. Estado inicial del proyecto

- **Stack tecnológico:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), `motion` (animaciones) y `lucide-react` (iconografía).
- **Arquitectura:** SPA estática con contexto de idioma (`LanguageContext`) y diccionario bilingüe (`src/i18n.ts`).
- **Secciones existentes:** Navegación fija, Hero, Sobre Mí (*Perfil del Hechicero*), Proyectos (*Dominio de Expansión*), Dominio Infinito, Habilidades (*Técnicas Especiales*), Tecnologías (*Arsenal Tecnológico*), Contacto y Footer.
- **Recursos visuales:** `Perfil.jpg`, `Gojo1.jpg`, `Gojo2.jpg`, `Gojo3.jpg`, `Gojo4.jpg` y `Gojo5.jpg`.

---

## 3. Problemas identificados en la auditoría inicial

### Visuales y de experiencia de usuario
1. **Imagen rota en Dominio Infinito:** `DomainExpansion.tsx` apuntaba a `/input_file_1.png`, archivo inexistente que generaba un error 404, mientras que `src/image/Gojo5.jpg` (ilustración *Hollow Purple*) no se utilizaba.
2. **Título cortado en "Sobre Mí":** `About.tsx` dividía el título con `.split(' ')[0]` y `[1]`, cortando `"Perfil del Hechicero"` a `"Perfil del"`.
3. **Superposición en móvil (Hero):** La frase inferior tenía `position: absolute; bottom: 10px`, lo que hacía que en pantallas móviles se superpusiera sobre la fotografía de perfil.
4. **Desbordamiento de barra de navegación en tablet (`768×1024`):** El menú de escritorio se activaba desde `md` (768px), causando saltos de línea en `"Sobre Mí"` y recorte del botón de idioma en el borde derecho.
5. **Menú móvil duplicado:** El selector de idioma aparecía tanto en la barra superior como repetido dentro del panel desplegable móvil.
6. **Jerarquía e inconsistencia de encabezados:** Cada sección repetía su propio marcado de título y animación con distintos márgenes y opacidades.

### Funcionales y de contenido
7. **Posicionamiento desalineado:** El portafolio describía únicamente un perfil Backend e incluía afirmaciones no respaldadas por la hoja de vida (`+3 años de experiencia`, `Spring Boot`, `liderazgo de equipos técnicos`).
8. **Proyectos clave ausentes y enlaces invertidos:** No figuraban **MIDAS**, **NEXUS ODONTO** ni el **Agente SDR con IA**. En los proyectos existentes, el enlace *"Ver Demo"* apuntaba al repositorio GitHub y *"Ver Código"* al perfil general en lugar del repositorio del proyecto.
9. **Porcentajes arbitrarios en habilidades:** `Skills.tsx` mostraba barras con porcentajes subjetivos (`90%`, `85%`, `80%`).
10. **Formación académica ausente:** No existía sección de estudios coherente con la hoja de vida.
11. **Formulario de contacto inoperante:** El `<form>` no tenía manejador `onSubmit`; al pulsar enviar solo recargaba la página. Los datos de correo y teléfono no eran enlaces clicables (`mailto:` / `tel:`).

### Técnicos, SEO, accesibilidad y seguridad
12. **SEO y metadatos por defecto:** `index.html` tenía `<html lang="en">` y `<title>My Google AI Studio App</title>`, sin `meta description`, Open Graph, Twitter Card ni favicon.
13. **Posible exposición de secretos en build:** `vite.config.ts` inyectaba `process.env.GEMINI_API_KEY` en el bundle del cliente pese a que el proyecto no utiliza la API de Gemini.
14. **Rendimiento en cursor y fuentes:** `CursedCursor.tsx` disparaba un `setState` de React en cada evento `mousemove` y las fuentes de Google se cargaban mediante `@import` bloqueante dentro de `index.css`.
15. **Accesibilidad:** Faltaban enlace *"Saltar al contenido"*, etiquetas `htmlFor`/`id` en el formulario, `aria-expanded`/`aria-controls` en el menú móvil, `aria-label` en iconos sociales, estilos `:focus-visible` y soporte para `prefers-reduced-motion`.

---

## 4. Mejoras visuales implementadas

- **Encabezado unificado (`SectionHeading.tsx`):** Consistencia tipográfica, de contraste y espaciado en todas las secciones, manteniendo el estilo original de palabra acentuada con brillo morado/azul.
- **Hero refinado (`Hero.tsx`):** Incorporación del rol **Desarrollador Junior Full Stack**, enlace directo de correo junto a GitHub y LinkedIn, y reposicionamiento en flujo normal de la frase inferior para eliminar superposiciones en móvil.
- **Sobre Mí y Formación Académica (`About.tsx`):** Corrección del título `"Perfil del Hechicero"`, reescritura enfocada en qué problemas resuelve y qué aporta a una organización, tarjetas alineadas de propuesta de valor y bloque estructurado con los 4 títulos académicos de la hoja de vida.
- **Presentación de proyectos (`Projects.tsx`):** Tarjetas destacadas para **MIDAS**, **NEXUS ODONTO** y **Agente SDR con IA** (con problema, funcionalidades principales, participación, valor aportado, estado cuando es verificable y etiquetas de stack) conservando el glassmorphism y borde con brillo original, seguidas por las 3 tarjetas de proyectos previos (*Sistema Bancario*, *Making The Grade*, *LMS Hogar*).
- **Dominio Infinito (`DomainExpansion.tsx`):** Restauración de la ilustración *Hollow Purple* (`Gojo5.jpg`) con carga diferida (`loading="lazy"`).
- **Habilidades sin porcentajes (`Skills.tsx`):** Reemplazo de barras porcentuales por dos bloques claros: **Áreas de conocimiento** (7 áreas clave) y **Competencias profesionales** (7 competencias transversales).
- **Arsenal Tecnológico categorizado (`TechGrid.tsx`):** Organización en las categorías de la hoja de vida (*Lenguajes de programación*, *Desarrollo de software*, *Bases de datos*, *IA y automatización*, *Herramientas de desarrollo* y *Otras tecnologías en proyectos*), conservando los acentos de color originales.
- **Navegación responsive (`App.tsx` y `LanguageToggle.tsx`):** Ajuste del punto de quiebre de escritorio a `lg` (`1024px`) y `whitespace-nowrap` en enlaces para garantizar una presentación limpia en tablets (`768×1024`) y móviles (`390×844`, `360×800`).

---

## 5. Mejoras técnicas implementadas

- **Centralización de datos (`src/data/profile.ts`):** URLs de contacto, redes y configuración preparada para hoja de vida PDF (ES/EN) en un único módulo reutilizable.
- **Internacionalización tipada y persistente (`src/LanguageContext.tsx`, `src/i18n.ts`):** Tipado estricto `Translation` para garantizar paridad 100% entre español e inglés, sincronización automática de `document.documentElement.lang` y persistencia en `localStorage`.
- **Seguridad (`vite.config.ts`):** Eliminación de `define: { 'process.env.GEMINI_API_KEY': ... }` y verificación del código fuente para confirmar ausencia de claves, tokens o credenciales expuestas.
- **Rendimiento (`CursedCursor.tsx`, `App.tsx`, `Hero.tsx`, `Projects.tsx`, `Contact.tsx`, `vite.config.ts`, `index.html`, `index.css`):**
  - Migración a `LazyMotion` (`domAnimation` + `m`) y división de código (`React.lazy` + `Suspense`) para todas las secciones debajo del pliegue y el cursor decorativo.
  - `manualChunks` en Vite para separar `vendor-react`, `vendor-motion` y `vendor-icons`, reduciendo el chunk principal de `394 KB` (`122.8 KB` gzip) a `211 KB` (`67.3 KB` gzip).
  - Carga no bloqueante de Google Fonts (`rel="preload" as="style"`) reduciendo los pesos descargados de 7 a 5 en `Outfit`.
  - Conversión de los fondos CSS (`Gojo3.jpg`, `Gojo4.jpg`) a etiquetas `<img>` con `loading="lazy"` y compresión de `Gojo1.jpg` (`134.5 KB → 96.5 KB`) y `Gojo5.jpg` (`261.5 KB → 170.6 KB`), de modo que en la carga inicial solo se descarga `Perfil.jpg` (`30.8 KB`).
  - `content-visibility: auto` (`.section-lazy`) en secciones fuera de pantalla, sustitución de `backdrop-blur-xl` por `backdrop-blur-sm` en tarjetas de proyectos y animación inicial inmediata en el Hero para mejorar FCP/LCP.
  - Migración del cursor a `useMotionValue` y `useSpring` (cero re-renders de React al mover el ratón) activado únicamente en dispositivos con puntero fino y sin preferencia de movimiento reducido.
- **SEO y metadatos (`index.html`, `metadata.json`):** Título descriptivo, `meta description`, `author`, `theme-color`, etiquetas Open Graph, Twitter Card y favicon SVG inline acorde a la paleta del portafolio.
- **Accesibilidad (`App.tsx`, `Contact.tsx`, `index.css`):** `MotionConfig reducedMotion="user"`, enlace *"Saltar al contenido"*, navegación semántica (`<header>`, `<nav>`, `<main>`, `<footer>`, `<blockquote>`), cierre del menú móvil con tecla `Escape`, asociación `label`/`input` y formulario funcional vía `mailto:` con enlaces `mailto:` y `tel:` clicables.

---

## 6. Archivos modificados y creados

### Creados
- `src/components/SectionHeading.tsx` — Componente reutilizable de encabezados de sección.
- `src/data/profile.ts` — Datos centralizados de contacto, redes y configuración de CV.
- `MEJORAS_PORTAFOLIO.md` — Documentación de la evolución del portafolio.

### Modificados
- `index.html` — SEO, Open Graph, Twitter Card, `preconnect` de fuentes y favicon SVG.
- `metadata.json` — Descripción actualizada a Desarrollador Junior Full Stack.
- `vite.config.ts` — Eliminación de inyección innecesaria de `GEMINI_API_KEY`.
- `src/index.css` — `scroll-behavior`, `scroll-padding-top`, `:focus-visible` y `prefers-reduced-motion`.
- `src/LanguageContext.tsx` — Persistencia de idioma, atributo `html[lang]` y exposición de contenido tipado.
- `src/i18n.ts` — Contenido bilingüe completo y sincronizado (ES/EN) alineado con la hoja de vida.
- `src/App.tsx` — Accesibilidad, `MotionConfig`, barra de navegación responsive y footer con redes.
- `src/components/LanguageToggle.tsx` — Atributo `type="button"`, `whitespace-nowrap` y ajustes responsive.
- `src/components/Hero.tsx` — Rol profesional, enlaces sociales/correo y corrección de frase inferior.
- `src/components/About.tsx` — Corrección de título, narrativa Full Stack y sección de formación académica.
- `src/components/Projects.tsx` — Proyectos destacados (MIDAS, NEXUS ODONTO, Agente SDR con IA) + proyectos previos y enlaces corregidos.
- `src/components/DomainExpansion.tsx` — Corrección de imagen rota (`Gojo5.jpg`) y texto adaptado a Full Stack.
- `src/components/Skills.tsx` — Reemplazo de porcentajes por áreas de conocimiento y competencias profesionales.
- `src/components/TechGrid.tsx` — Tecnologías agrupadas por categorías de la hoja de vida.
- `src/components/Contact.tsx` — Formulario funcional con `mailto:`, enlaces clicables y accesos a GitHub/LinkedIn.
- `src/components/CursedCursor.tsx` — Optimización con `MotionValue` y soporte de `pointer: fine` / movimiento reducido.

---

## 7. Pruebas realizadas

1. **Verificación de tipos (`npm run lint` / `tsc --noEmit`):** Sin errores ni advertencias de TypeScript.
2. **Compilación de producción (`npm run build` / `vite build`):** Bundle generado correctamente con todos los recursos (incluyendo `Gojo5.jpg`).
3. **Escaneo de seguridad en `src/`:** Confirmada ausencia de claves de API, tokens o secretos expuestos.
4. **Auditoría en navegador headless (Chrome DevTools Protocol) sobre `http://localhost:4174/`:**
   - Consola y excepciones en tiempo de ejecución.
   - Peticiones de red (detección de 4xx/5xx) e integridad de imágenes (`complete && naturalWidth > 0`).
   - Detección de IDs duplicados en el DOM.
   - Cambio de idioma dinámico (`ES → EN → ES`) y verificación de todos los encabezados `<h2>` y `html[lang]`.
   - Apertura y cierre del menú móvil.
   - Pruebas responsive y verificación de desbordamiento horizontal (`scrollWidth <= innerWidth`) en las 6 resoluciones de referencia: `1920×1080`, `1440×900`, `1366×768`, `768×1024`, `390×844` y `360×800`.
   - Inspección visual de capturas de cada sección y de las vistas tablet/móvil.

---

## 8. Resultados obtenidos

| Verificación | Resultado |
|---|---|
| `npm run lint` (`tsc --noEmit`) | Aprobado (0 errores) |
| `npm run build` (`vite build`) | Aprobado (bundle limpio) |
| Errores de consola | 0 |
| Peticiones de red fallidas (4xx/5xx) | 0 |
| Imágenes rotas | 0 (3/3 cargadas correctamente) |
| IDs duplicados en DOM | 0 |
| Cambio de idioma ES ⇄ EN | Verificado en todos los encabezados y `html[lang]` |
| Desbordamiento horizontal (`1920`, `1440`, `1366`, `768`, `390`, `360`) | `false` en las 6 resoluciones |
| Menú móvil (`390×844`) | Apertura y cierre verificados |

---

## 9. Comparación antes y después

| Aspecto | Antes | Después |
|---|---|---|
| Posicionamiento | Desarrollador Backend (+3 años / Spring Boot no verificados) | Desarrollador Junior Full Stack, Tecnólogo en Desarrollo Computacional |
| Título "Sobre Mí" | Cortado: `"Perfil del"` | Completo: `"Perfil del Hechicero"` / `"Sorcerer Profile"` |
| Imagen "Dominio Infinito" | Rota (`/input_file_1.png`, 404) | Funcional (`Gojo5.jpg`, *Hollow Purple*) |
| Proyectos | 3 proyectos con enlaces Demo/Código invertidos | 6 proyectos (3 destacados: MIDAS, NEXUS ODONTO, Agente SDR + 3 previos) con enlaces verificados |
| Habilidades | Porcentajes arbitrarios (`90%`, `85%`, `80%`) | 7 áreas de conocimiento + 7 competencias profesionales |
| Tecnologías | 8 tarjetas planas sin categorizar | 6 categorías estructuradas alineadas con la hoja de vida |
| Formación académica | Inexistente | 4 títulos verificables (Campuslands, UTS, SENA, El Carmen) |
| Responsive en tablet (`768px`) y móvil (`390px`) | Navbar cortado en `768px`; frase superpuesta a la foto en `390px` | Cero recortes, cero superposiciones y cero scroll horizontal en las 6 resoluciones |
| Formulario de contacto | Recargaba la página sin acción | Envía correo prellenado (`mailto:`) con validación y accesibilidad |
| SEO / Seguridad | Título genérico de AI Studio y `GEMINI_API_KEY` en `vite.config.ts` | Metadatos completos, Open Graph, favicon y sin variables sensibles en build |

---

## 10. Recomendaciones futuras

1. **Agregar archivos de hoja de vida (PDF):** Copiar `CV_Sergio_Serrano_ES.pdf` y `CV_Sergio_Serrano_EN.pdf` en `public/cv/` y cambiar `cv.available = true` en `src/data/profile.ts` para activar automáticamente los botones de descarga en Hero y Contacto.
2. **Capturas de los proyectos destacados:** Incorporar miniaturas reales de interfaz o diagramas de arquitectura para MIDAS, NEXUS ODONTO y el Agente SDR cuando estén disponibles públicamente.
3. **Limpieza de dependencias no utilizadas en `package.json`:** En una iteración posterior se pueden retirar `@google/genai`, `express`, `dotenv` y `tsx` si el portafolio continuará desplegándose como sitio estático (no se eliminaron ahora para respetar la restricción de no alterar dependencias sin necesidad).
4. **Formulario con backend/servicio externo (opcional):** Si se desea envío directo sin abrir el cliente de correo del usuario, se puede conectar a un servicio gratuito como Formspree o Web3Forms.
5. **Imagen Open Graph (`og:image`) y URL canónica:** Al publicar en un dominio definitivo, añadir `og:url` y `og:image` con la URL absoluta de producción para mejorar la previsualización al compartir en LinkedIn.

---

## 11. Limitaciones o aspectos pendientes

- **Hoja de vida en PDF:** No se encontraron archivos PDF en el repositorio, por lo que los botones de descarga quedaron preparados pero ocultos (`cv.available = false`) para evitar enlaces rotos hasta que se copien los archivos.
- **Repositorio de MIDAS:** El enlace proporcionado (`https://github.com/CAMPUS-ESSA-Nodux/G1-MIDAS`) corresponde a un repositorio privado o restringido; se integró con la etiqueta *"Acceso restringido"* y se incluyó únicamente información verificable sin inventar funcionalidades no públicas.
- **Repositorio y estado del Agente SDR con IA:** No se proporcionó enlace público ni estado específico; se presenta como *"Repositorio privado · Disponible bajo solicitud"* sin inventar URLs ni métricas.
- **Imágenes dedicadas por proyecto:** Al no existir capturas propias de cada proyecto dentro del repositorio, las tarjetas mantienen el diseño original basado en iconografía de `lucide-react` y el fondo estilizado de la sección.

