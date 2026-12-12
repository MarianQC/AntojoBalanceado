# Antojo Balanceado

Sitio web multipágina en HTML5, CSS3 y JavaScript vanilla, basado en el dossier de planificación del proyecto.

## Sitio en línea

🔗 **https://marianqc.github.io/AntojoBalanceado/**

## Ejecutar en Windows

1. Descomprime la carpeta `antojo-balanceado`.
2. Abre la carpeta en el Explorador de archivos.
3. Haz clic en la barra de direcciones, escribe `cmd` y presiona Enter.
4. En la ventana de comandos ejecuta:

   ```bash
   py -m http.server 8000
   ```

5. Abre el navegador y escribe `http://localhost:8000/`.
6. Para detener el servidor, vuelve a la ventana de comandos y presiona `Ctrl + C`.

> Importante: el servidor debe iniciarse dentro de la carpeta que contiene `index.html`. No abras el HTML directamente con doble clic; usa la dirección `http://localhost:8000/`.

## Estructura

- `index.html` y las páginas HTML: secciones del sitio.
- `assets/css/styles.css`: estilos globales responsive.
- `assets/js/menu.js`: catálogo centralizado con precios en centavos y datos nutricionales estimados.
- `assets/js/app.js`: navegación, filtros, configurador, carrito y formularios locales.
- `assets/img/`: logotipo y fotografías referenciales de alimentos.

## Actualizar el catálogo

Edita `assets/js/menu.js`. Cada producto incluye ID, nombre, categoría, precio en centavos, calorías estimadas, descripción, imagen, etiquetas, alérgenos y proteína estimada.

## Reemplazar imágenes

Guarda las imágenes optimizadas en formato WebP dentro de `assets/img/` y actualiza el nombre de archivo en el campo `img` del producto correspondiente en `assets/js/menu.js`.

## Nota técnica

El carrito se conserva en `localStorage` con la clave `antojo_cart_v1`. Los formularios y pedidos funcionan como simulación local; no existe backend ni procesamiento de pagos.

## Cambios de la versión 5

- **Navbar:** fondo claro con el logo a color (antes se veía en blanco por un filtro CSS). Se compacta y gana sombra al hacer scroll.
- **Carrusel de inicio:** 5 diapositivas (hamburguesa, pizza, combo/tacos, fritada, postres) con autoplay de 6 s, flechas, puntos con barra de progreso, teclado (← →), deslizamiento en celular y pausa al pasar el mouse. Se edita en el arreglo `slides` de `assets/js/app.js`.
- **Mapa en el footer:** tarjeta con información de ubicación, botón "Cómo llegar" y el mapa de Google, visible en todas las páginas.
- **Sobre nosotros:** imagen del local en Plaza Comercial Urdesa con letrero y logo, y clientes comiendo (`assets/img/local-urdesa.webp`). Para usar una foto real, reemplaza ese archivo con el mismo nombre.
- **Animaciones:** aparición al hacer scroll, contadores, banda en movimiento, producto que "vuela" al carrito, efecto ripple en botones, inclinación 3D en tarjetas, botón de WhatsApp y botón "volver arriba". Todo está en `assets/js/effects.js` y al final de `styles.css`. Se desactivan si el usuario tiene activado "reducir movimiento".

## Cambios de la versión 6

- **Imágenes:** cada uno de los 21 platos tiene su propia foto (antes había fotos repetidas). La relación plato–foto está en el campo `img` de `assets/js/menu.js`.
- **Inicio:** el carrusel ahora usa las 5 fotos de clientes (`clientes-1.webp` a `clientes-5.webp`). Textos y botones en `homeSlides` dentro de `assets/js/app.js`.
- **Nutrición:** el carrusel de platos se movió aquí y ahora muestra calorías y proteína. Sus botones filtran la tabla. Se edita en `nutriSlides` dentro de `app.js`.
- **Sobre nosotros:** foto real del local (`local-urdesa.webp`), sección "Nuestro equipo" (`equipo-urdesa.webp`) y galería "Momentos Antojo" (`momento-*.webp`).

## Cambios de la versión final

- **Colores:** navbar y footer usan el mismo verde suave (`--soft` al final de `styles.css`) para que el logo se vea bien.
- **Footer:** 3 columnas (logo, enlaces y redes sociales), sin la columna de contacto repetida. La tarjeta del mapa incluye el correo y ya no tiene el botón "Cómo llegar".
- **Íconos:** los emojis se reemplazaron por íconos de línea. Están en el objeto `ICONS` al inicio de `assets/js/app.js`.
- **Carrito:** el botón para eliminar un producto ahora es un ícono de basurero.
- **Reseñas:** nueva página `resenas.html`. Las reseñas se guardan en el navegador (localStorage). El botón "Dejar mi reseña" aparece antes del footer en Inicio, Menú, Detalle del plato, Pedido y Nosotros.
- **Blog:** cada artículo muestra su imagen de portada y el texto va en un solo bloque, sin líneas separadoras.
