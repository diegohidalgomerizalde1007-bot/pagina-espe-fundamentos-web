# ESPE · Portada institucional optimizada con HTML y CSS

**Fundamentos Web · Segundo parcial**  
Proyecto académico de Brayan, Brenda y Diego. Esta recreación de la página de inicio de la [Universidad de las Fuerzas Armadas ESPE](https://www.espe.edu.ec/) es un ejercicio de clase y no es el sitio oficial.

## Objetivo

Conservar los contenidos y recursos institucionales de la portada de referencia, organizar el HTML por secciones semánticas y resolver el diseño adaptable y las interacciones con una sola hoja CSS. La entrega integra una versión previa del equipo, desarrollada con apoyo de IA, y la posterior optimización de los archivos multimedia.

## Cómo abrir el proyecto

1. Clona el repositorio o descarga y descomprime el ZIP desde **Code**.
2. Abre `index.html` en el navegador, manteniendo `recursos/` al lado de la página.
3. Usa el enlace del pie a `comparacion.html` para revisar el ejemplo de Noticias.

La portada se puede visualizar localmente. Las búsquedas, el tour y los destinos externos requieren conexión. No hay que instalar dependencias. Noticias, fechas y cifras pertenecen a la captura académica del proyecto.

## Organización

| Ruta | Contenido |
|---|---|
| `index.html` | Sedes, accesos, oferta, noticias, eventos, buscador, carreras, investigación, universidad, Alumni, certificaciones, cifras y pie. |
| `style.css` | Variables, BEM, Flexbox, Grid, cuatro puntos de ruptura, foco visible y animaciones. |
| `recursos/` | 47 archivos locales de imágenes, videos, tipografía y licencia de la fuente. |
| `comparacion.html` | Comparación del marcado de Noticias para la exposición. |
| `Recursos.md` | Inventario y procedencia de la versión de referencia anterior a la optimización. |

## Integración por turnos

| Integrante | Bloque asignado | Comprobación |
|---|---|---|
| Brayan | Base, cabecera, sedes, accesos, primera galería y adaptación a pantallas | Cambiar de sede, teclado y menú móvil. |
| Brenda | Noticias, eventos, oferta, investigación, universidad y Alumni | Revisar filtros, imágenes, enlaces y testimonios. |
| Diego | Certificaciones, cifras, pie, comparación, interacciones y documentación | Probar la pausa, las cifras, el zoom, el movimiento reducido y las rutas finales. |

Los commits de esta etapa corresponden a la integración y revisión por bloques de un proyecto ya existente. La autoría de los recursos institucionales corresponde a sus titulares.

## Optimización y correcciones

La portada anterior y la carpeta optimizada contienen 51 archivos cada una. Su tamaño conjunto pasó de **8.144.468 a 2.947.172 bytes** (63,81 % menos, sin incluir este README ni los metadatos de Git). Se comparó el tamaño de los archivos en disco, no el tiempo de carga en red. La hoja CSS se conservó sin cambios entre esas dos carpetas.

En esta versión, las referencias locales que actualizan el inventario de `Recursos.md` son:

- `recursos/oferta-1.webp` a `oferta-6.webp` y `recursos/investigacion-1.webp` a `investigacion-3.webp`.
- `recursos/campus.webp`, `recursos/novena_navidad_espe_prueba-1024x472.webp` y `recursos/sello-0.webp` a `sello-12.webp`.
- Los nombres de los archivos en los sitios de procedencia pueden tener otra extensión.

Las cifras 47, 33K+, 100+ y Top 5 se muestran sin esperar al desplazamiento. La regla final desactiva el rebote descrito en el inventario anterior. La pista de certificaciones mantiene un control de pausa.

## Pruebas antes de presentar

- [ ] Comprobar la página a 320, 390, 768 y 1440 px. En móvil, solo la fila de fotografías debe desplazarse lateralmente.
- [ ] Recorrer con Tab el salto al contenido, el menú, los filtros, los enlaces y los controles de pausa.
- [ ] Cambiar entre las tres sedes y alternar video y foto.
- [ ] Revisar las seis imágenes de oferta y las tres de investigación. Probar la elevación con puntero y teclado.
- [ ] Comprobar los sellos y la visibilidad inmediata de los cuatro valores.
- [ ] Activar movimiento reducido en el sistema y verificar que el contenido siga legible.
- [ ] Abrir la comparación desde el pie y regresar a Noticias.

## Créditos

El material institucional procede de la ESPE y de los archivos aportados al proyecto. Los enlaces de procedencia están en [Recursos.md](Recursos.md). La licencia de la fuente Manrope se conserva en [recursos/OFL.txt](recursos/OFL.txt).
