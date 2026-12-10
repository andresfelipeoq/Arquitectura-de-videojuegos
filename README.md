# Arquitectura de videojuegos

https://andresfelipeoq.github.io/Arquitectura-de-videojuegos/

Sitio web dinámico y responsive con el contenido de Arquitectura de videojuegos I y II, con ejemplos interactivos y una simulación de física en tiempo real.

Autor: Ingeniero de Software Andres Felipe Osorio Quintero
Canal: https://www.youtube.com/@TecnicosUdeCaldas

## Tecnologías

La página fue creada con HTML5, CSS3 y JavaScript puro, sin frameworks. Solo se carga la tipografía desde Google Fonts.

## Estructura

```
index.html   Estructura de la página
styles.css   Estilos y diseño responsive
script.js    Contenido, lógica e interactividad
README.md    Documentación
```

## HTML

- Etiquetas semánticas: `header`, `nav`, `main`, `section`, `article`, `footer`.
- Etiquetas principales: `h1`, `h2`, `h3`, `p`, `a`, `button`, `canvas`, `input` de tipo range y `script`.
- Metaetiquetas `charset`, `viewport` y `description`.
- Atributos de accesibilidad: `aria-expanded`, `aria-controls`, `aria-live`, `aria-label`.

## CSS

- Variables personalizadas en `:root` (`--sky`, `--navy`, `--accent`, `--radius`).
- Selectores de clase, de elemento, de atributo (`[aria-expanded=true]`), pseudoclases (`:hover`, `:focus-visible`) y combinadores (`.panel>div`).
- CSS Grid con `repeat(auto-fit, minmax())` y Flexbox.
- Paneles desplegables animados con `grid-template-rows` de `0fr` a `1fr`.
- Degradado `linear-gradient` en el módulo II.
- Media queries `max-width` y `prefers-reduced-motion`, y función `clamp()`.

## JavaScript

- Datos en arreglos y objetos (`MODULOS`, `DEMOS`) y construcción del DOM con `document.createElement`.
- Variables `const` y `let`, funciones flecha, desestructuración, `Set`, `Map`, `forEach`, `filter`.
- Eventos: `onclick`, `oninput`, `pointerdown`, `pointermove`.
- Manipulación del DOM: `classList.toggle`, `setAttribute`, `textContent`, `appendChild`.
- Simulación con Canvas 2D y `requestAnimationFrame`: gravedad, rebotes, colisiones entre círculos y partición espacial con cuadrícula.
- Temporizadores con `setInterval` para partículas y máquina de estados del NPC.

## Contenido

Módulo I: arquitectura de software, gestión de recursos, física y colisiones, optimización, géneros y proyecto final.
Módulo II: organización de proyectos, PC y móvil, sistemas de juego e IA sencilla de personajes.
