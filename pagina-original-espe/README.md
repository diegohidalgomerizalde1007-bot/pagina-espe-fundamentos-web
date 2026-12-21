<<<<<<< HEAD
# Página de inicio original de la ESPE

Copia de la portada de https://www.espe.edu.ec/ descargada el 19 de diciembre de 2026 para el trabajo de Fundamentos de sistemas web (36632). Se guarda solo con fines académicos, para estudiar cómo está construida en HTML y CSS. No es el sitio oficial.

## Qué hay en cada carpeta

- `index.html`: el HTML original tal como lo entrega el servidor, en una sola línea de unos 900 KB.
- `index_local.html`: el mismo HTML con las rutas cambiadas para que cargue los archivos de esta carpeta.
- `codigo-legible/index-formateado.html`: el HTML original con sangría, para poder leerlo (unas 9 500 líneas).
- `codigo-legible/estilos-combinados-formateado.css`: la hoja de estilos combinada de 2,7 MB con sangría (unas 150 000 líneas).
- `wp-content/litespeed/css` y `wp-content/litespeed/js`: el CSS y el JavaScript que LiteSpeed Cache combina y reduce.
- `wp-content/plugins`: archivos de los complementos que usa la página (Elementor, Elementor Pro, Premium Addons, Element Pack, UiCore Framework, UiCore Animate, Readabler, Pretty File Links).
- `wp-content/uploads`: imágenes, logotipos, fuentes y el video de portada que sube la universidad.
- `wp-includes`: archivos propios de WordPress.

## Cómo verla

Abre la carpeta en VS Code y usa Live Server sobre `index_local.html`. Con doble clic algunas fuentes e iconos no cargan. Sin internet no funcionan el chatbot, Google Tag Manager, los videos de YouTube ni los buscadores, porque dependen de otros servidores.

## Con qué fue creada

WordPress con Elementor 4.4.3 y Elementor Pro, el tema UiCore Pro y los complementos Premium Addons, Essential Addons, Element Pack, Header Footer Elementor, Readabler, Rank Math Pro, Complianz y WPML. LiteSpeed Cache 7.9.5 junta y reduce el CSS y el JavaScript.

## Datos que muestra el código

- Una sola hoja de estilos combinada de 2,7 MB, de la que la portada usa cerca del 10 %.
- 2 056 reglas con `!important` y 614 bloques `@media`.
- 2 088 elementos `div` y 53 etiquetas `script`.
=======
# ESPE | Portada institucional con HTML y CSS

Proyecto académico de **Fundamentos Web · Segundo parcial**  
**Integrantes:** Brenda Aguirre, Brayan Cevallos y Diego Hidalgo.

Recreación académica de la página de inicio de la [Universidad de las Fuerzas Armadas ESPE](https://www.espe.edu.ec/). El proyecto toma como referencia los contenidos y recursos institucionales. Esta versión se desarrolló con apoyo de IA y se optimizó para reducir el tamaño de los archivos multimedia.

## Objetivo

Construir una portada adaptable a celulares, tabletas y computadoras usando HTML semántico y CSS puro. El equipo integra el proyecto por secciones y comprueba la navegación, el diseño y la accesibilidad en cada etapa.

## Distribución del trabajo

| Turno | Integrante | Responsabilidad de integración |
| --- | --- | --- |
| 1 | Brenda Aguirre | Estructura HTML, estilos base, cabecera, sedes, accesos rápidos, galería de formación y diseño adaptable. |
| 2 | Brayan Cevallos | Noticias, eventos, buscador de carreras, investigación, universidad y Alumni. |
| 3 | Diego Hidalgo | Certificaciones, cifras, pie de página, animaciones, comparación y pruebas finales. |

## Tecnologías y diseño

- HTML5 semántico para organizar el contenido y los formularios.
- CSS con variables, convención BEM, Flexbox y Grid.
- Diseño móvil primero, con puntos de ruptura en 36, 48, 62 y 72 rem.
- Fotografías WebP, videos de sedes y tipografía Manrope local.
- Foco visible, navegación por teclado y respeto por la preferencia de movimiento reducido.

## Estructura prevista de la entrega

| Archivo o carpeta | Función |
| --- | --- |
| `index.html` | Página principal. |
| `style.css` | Estilos, diseño adaptable y animaciones. |
| `recursos/` | Imágenes, sellos, videos, fuente y licencia tipográfica. |
| `comparacion.html` | Ejemplo de comparación del código de Noticias. |
| `Recursos.md` | Inventario de referencia y procedencia del material. |

## Cómo abrir el proyecto

1. Clona el repositorio o descarga y descomprime el ZIP.
2. Abre `index.html` en un navegador. Mantén `style.css` y la carpeta `recursos/` junto al HTML.
3. Comprueba el diseño a 320, 390, 768 y 1440 px y recorre los controles con Tab.

No se requiere instalar dependencias. Los destinos externos, las búsquedas institucionales y los recorridos virtuales necesitan conexión. Durante la integración, los enlaces a bloques pendientes se completarán en los siguientes turnos.

## Créditos

Los contenidos, la identidad visual y los recursos institucionales pertenecen a sus respectivos titulares. Este repositorio es un ejercicio de clase y no representa el sitio oficial de la ESPE. La licencia de la tipografía se conserva en [recursos/OFL.txt](recursos/OFL.txt).
>>>>>>> bbc8c3c61f55ce3ca65f8c983c6d43764b628967
