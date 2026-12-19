<p align="right">
  <a href="./LND-UT2-CSS-Basico.md" title="Español"><img src="../flags/es.svg" width="40" height="24" alt="Español"></a>
  <a href="./LND-UT2-CSS-Basico.en.md" title="English"><img src="../flags/gb.svg" width="40" height="24" alt="English"></a>
</p>

# U.T. 2 — CSS básico

*Una guía muy práctica: aprende haciendo*

## Contenido

- [0. Antes de empezar](#0-antes-de-empezar)
- [1. El documento más sencillo usando CSS](#1-el-documento-más-sencillo-usando-css)
- [2. Selectores básicos](#2-selectores-básicos)
- [3. Los atributos “class” e “id”](#3-los-atributos-class-e-id)
    - [3.1. El atributo “class”](#31-el-atributo-class)
    - [3.2. El atributo “id”](#32-el-atributo-id)
- [4. CSS Box Model](#4-css-box-model)
    - [4.1. CSS Outline](#41-css-outline)
- [5. Colores](#5-colores)
- [6. CSS en línea, interno y externo.](#6-css-en-línea-interno-y-externo)
- [7. Imágenes.](#7-imágenes)
    - [7.1. Imágenes en background](#71-imágenes-en-background)
    - [7.2. Iconos](#72-iconos)
    - [7.3. Imágenes usando un contenedor div y el atributo CSS `object-fit`.](#73-imágenes-usando-un-contenedor-div-y-el-atributo-css-object-fit)
- [8. Elemento `<div>` vs `<span>`](#8-elemento-div-vs-span)
- [9. Usar el atributo display para comprender los elementos en bloque (block), en línea (inline) y en línea-bloque (`inline-block`).](#9-usar-el-atributo-display-para-comprender-los-elementos-en-bloque-block-en-línea-inline-y-en-línea-bloque-inline-block)
- [10. `display: none` vs `visibility:hidden`](#10-display-none-vs-visibilityhidden)
- [11. Uso de fuentes de texto](#11-uso-de-fuentes-de-texto)
    - [11.1. Familias de fuentes genéricas](#111-familias-de-fuentes-genéricas)
    - [11.2. Serif vs sans-serif](#112-serif-vs-sans-serif)
    - [11.3. Ejemplo con fuentes con fallbacks](#113-ejemplo-con-fuentes-con-fallbacks)
    - [11.4. Ejemplos de cada tipo de fuente genérica que sea Web Safe.](#114-ejemplos-de-cada-tipo-de-fuente-genérica-que-sea-web-safe)
    - [11.5. Fuentes de Google](#115-fuentes-de-google)
    - [11.6. Emparejamiento de fuentes](#116-emparejamiento-de-fuentes)
- [12. Pseudo clases](#12-pseudo-clases)
- [13. Pseudo elementos](#13-pseudo-elementos)
- [14. Unidades de medida CSS](#14-unidades-de-medida-css)
    - [14.1. Unidades absolutas más usadas](#141-unidades-absolutas-más-usadas)
    - [14.2. Unidades relativas más usadas](#142-unidades-relativas-más-usadas)
    - [14.3. Un ejemplo con lo que usaremos: únicamente px, em y rem](#143-un-ejemplo-con-lo-que-usaremos-únicamente-px-em-y-rem)
    - [14.4. Uso de las medidas más usuales: px, rem, em, %, vw, vh, vmin y vmax (límitate a estas salvo casos muy raros)](#144-uso-de-las-medidas-más-usuales-px-rem-em--vw-vh-vmin-y-vmax-límitate-a-estas-salvo-casos-muy-raros)
- [15. Media Queries](#15-media-queries)
    - [15.1. Diseño responsive](#151-diseño-responsive)
    - [15.2. Ejemplo responsive usando media queries (muy básico)](#152-ejemplo-responsive-usando-media-queries-muy-básico)
    - [15.3. Diseño Web Responsive Mobile First](#153-diseño-web-responsive-mobile-first)
    - [15.4. Diseño Web Responsive Desktop First](#154-diseño-web-responsive-desktop-first)
- [16. Flexbox](#16-flexbox)
    - [16.1. Ejemplo para disponer cajas horizontalmente (row) o verticalmente (columna).](#161-ejemplo-para-disponer-cajas-horizontalmente-row-o-verticalmente-columna)
    - [16.2. Ejemplo para distribuir las cajas en el eje principal.](#162-ejemplo-para-distribuir-las-cajas-en-el-eje-principal)
    - [16.3. Ejemplo con `flex-grow`, `flex-shrink` y `flex-basis`.](#163-ejemplo-con-flex-grow-flex-shrink-y-flex-basis)
- [17. Ejemplo para diseño responsive con Flexbox y Media Queries.](#17-ejemplo-para-diseño-responsive-con-flexbox-y-media-queries)

## 0. Antes de empezar

- Clona el proyecto: <https://github.com/tcrurav/LND-CSS-EXAMPLES.git>
- En este proyecto he puesto los comentarios en español para facilitar el aprendizaje del alumnado.
- En los proyectos de clase que haga el alumnado se seguirá la siguiente guía de estilos:
    - Lo que ve el usuario está en español.
    - Lo que trabaja el equipo de desarrollo está en inglés, incluidos:
        - los comentarios
        - nombres de identificadores (id)
        - nombres de clases (class)
        - nombres de archivos tanto HTML, CSS, JavaScript, imágenes, vídeos, etc.
        - Repito: Todo en inglés salvo lo que ve el usuario.
    - Clases en JavaScript. (`PascalCase`)
    - Variables y funciones de JavaScript. (`camelCase`)
    - Constantes de JavaScript. (`SNAKE_CASE` en mayúsculas). No es lo usual en JavaScript pero pedagógicamente es adecuado para que el alumnado diferencie entre constantes y variables.
    - Estilos (atributos id y class). (`hyphen-case` ó `kebab-case` en minúsculas).
    - Etiquetas HTML (en minúsculas).
    - Atributos de etiquetas HTML en minúsculas y sin separación antes y después del signo de igual.
    - Todos los ficheros deben estar formateados (usar opción Format document de Visual Studio Code) con las tabulaciones a 4 espacios.
    - Los nombres de los ficheros deben estar con `hyphen-case` ó `kebab-case` en minúsculas.

## 1. El documento más sencillo usando CSS

En Visual Studio Code abre una carpeta “basic-css-exercise”.

**MUY IMPORTANTE:** Siempre que vas a hacer un nuevo proyecto todos los ficheros de ese proyecto están en una carpeta y en Visual Studio Code debes abrir dicha carpeta. No abras los ficheros aisladamente.

A continuación, crea un documento `index.html`, y en él escribe “html” hasta que veas la opción para abrir un documento HTML5:

![Selección de html:5 en Emmet de Visual Studio Code](imagenes/pagina-04-01.png)

Te saldrá un código que debes modificar hasta que coincida con el siguiente:

![Código inicial de index.html](imagenes/pagina-04-02.png)

Código de `index.html` antes de enlazar los estilos:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - index</title>
</head>

<body>
    <h1>El Ejemplo más básico</h1>
    <p>Un ejemplo con estilos externos</p>
</body>

</html>
```

A continuación escribe “link” y selecciona la opción señalada:

![Selección de link:css en Emmet](imagenes/pagina-04-03.png)

El resultado es la siguiente línea dónde se ha modificado la ruta relativa de un fichero para que sea `css/style.css`:

![Código HTML con el enlace al archivo css/style.css](imagenes/pagina-05-01.png)

Dentro del elemento `<head>`, después del título, añade:

```html
<link rel="stylesheet" href="css/style.css">
```

Si haces Ctrl + clic sobre el fichero te saldrá la ventana:

![Cuadro de diálogo Create File de Visual Studio Code](imagenes/pagina-05-02.png)

Y a continuación al hacer clic sobre “Create File” se te creará el fichero `css/style.css` en el que introduciremos los siguientes estilos:

![Estilos CSS del primer ejemplo](imagenes/pagina-05-03.png)

```css
body {
    background-color: lightblue;
}

h1 {
    color: white;
    text-align: center;
}

p {
    font-size: 16px;
    color: black;
}
```

El resultado es tu primer documento HTML con estilos en el navegador:

![Primer documento HTML con estilos en el navegador](imagenes/pagina-06-01.png)

Observa en el pantallazo anterior que:

- `background-color`, indica el color de fondo del elemento body.
- color, indica el color del texto en los elementos h1 y p.
- `text-align`, se usa para centrar el texto del elemento h1.
- `font-size`, se usa para indicar el tamaño del elemento p.

Es importante que tengas en cuenta que veas la sintaxis:

![Sintaxis de una regla CSS: selector, declaración, propiedad y valor](imagenes/pagina-06-02.png)

Una **regla CSS** consta de un selector y una o varias declaraciones. Cada declaración incluye una propiedad y un valor.

```css
h1 {
    text-align: center;
}
```

En este ejemplo, `h1` es el selector, `text-align` la propiedad y `center` el valor.

> **Observa y Prueba**
> Prueba a cambiar los valores anteriores en tus estilos. Añade nuevos elementos y cambia los colores de dichos elementos.

## 2. Selectores básicos

Copia y pega el siguiente código HTML en `exercise-01.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.1</title>

    <link rel="stylesheet" href="css/exercise-01-style.css">
</head>

<body>
    <h1>Ejercicio 1</h1>

    <p>Este es el primer párrafo</p>
    <p>Este es el segundo párrafo</p>
    <p>Este es el tercer párrafo</p>
</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-01-style.css`:

```css
/* Selector universal, que selecciona todos los elementos de la página */
* {
    text-align: center;
}

body {
    background-color: lightblue;
}

/* Selector de agrupación, que selecciona todos los elementos <h1> y <p> de la página */
h1, p {
    color: darkblue;
}

/* Selector de tipo, que selecciona todos los elementos <p> de la página */
p {
    font-size: 16px;
}

h1 {
    font-size: 32px;
}
```

> **Observa**
> Los comentarios en CSS (`/* ... */`) son diferentes a los de HTML (`<!-- ... -->`).

El resultado en tu navegador es el siguiente:

![Resultado del ejercicio 1: selectores básicos](imagenes/pagina-07-01.png)

Es importante que comprendas los siguientes selectores:

- `Selector universal`, que selecciona todos los elementos de la página.
- `Selector de agrupación`, que selecciona todos los elementos que aparecen en el selector separados por comas.
- `Selector de tipo`, que selecciona todos los elementos de un tipo. En el ejemplo todos los elementos `<p>` de la página.

**IMPORTANTE:** Si a un elemento le afectan varias reglas para una misma propiedad, la cascada determina cuál tiene prioridad. Si tienen igual importancia, origen y especificidad, prevalece la última declaración aplicable. En cualquier caso veremos más adelante con detenimiento este aspecto.

**IMPORTANTE:** El selector universal se suele utilizar para normalizar, es decir quitar los estilos por defecto de los navegadores, para que tu página se vea igual en todos los navegadores.

## 3. Los atributos “class” e “id”

### 3.1. El atributo “class”

Copia y pega el siguiente código HTML en `exercise-02.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.2</title>

    <link rel="stylesheet" href="css/exercise-02-style.css">
</head>

<body>
    <h1>Ejercicio 2</h1>

    <h2>Primer grupo de párrafos</h2>
    <p class="first-group">Este es el primer párrafo</p>
    <p class="first-group">Este es el segundo párrafo</p>
    <p class="first-group">Este es el tercer párrafo</p>

    <h2>Segundo grupo de párrafos</h2>
    <p class="second-group">Este es el cuarto párrafo</p>
    <p class="second-group">Este es el quinto párrafo</p>
    <p class="second-group">Este es el sexto párrafo</p>
</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-02-style.css`:

```css
/* Este es el selector universal, que selecciona todos los elementos de la página */
* {
    text-align: center;
}

body {
    background-color: lightblue;
}

.first-group {
    color: red;
    font-weight: bold;
}

.second-group {
    color: green;
    font-style: italic;
    font-weight: bold;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 2: selectores de clase](imagenes/pagina-09-01.png)

Ten en cuenta lo siguiente:

- `El selector de clase “.”` aplica el mismo estilo a todos los elementos de dicha clase. Fíjate que en este caso los selectores .first-group y .second-group
- El atributo `font-weight`, aplica el peso a aplicar. En este ejemplo: bold, que es negrita.
- El atributo `font-style`, aplica el estilo “italic” o cursiva en este ejemplo.

### 3.2. El atributo “id”

Copia y pega el siguiente código HTML en `exercise-03.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.3</title>

    <link rel="stylesheet" href="css/exercise-03-style.css">
</head>

<body>
    <h1>Ejercicio 3</h1>

    <h2>Un listado de Marcas de coches</h2>
    <ul>
        <li>Seat</li>
        <li>Volkswagen</li>
        <li id="audi">Audi</li>
        <li>Toyota</li>
    </ul>
</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-03-style.css`:

```css
body {
    background-color: lightblue;
}

li {
    color: red;
}

#audi {
    color: green;
    font-weight: bold;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 3: selector por id](imagenes/pagina-10-01.png)

Ten en cuenta lo siguiente:

- `El selector id “#”` aplica el estilo a un único elemento en el documento HTML.

**IMPORTANTE:** No puede haber dos elementos HTML con el mismo valor en el atributo id en un mismo documento HTML.

Piensa que hasta ahora hemos visto los siguientes selectores:

| Selector | Ejemplo | Descripción |
| --- | --- | --- |
| `#id` | `#audi { color: green; }` | Selecciona el elemento con el atributo `id="audi"`. |
| `.class` | `.first-group { color: green; }` | Selecciona los elementos con el atributo `class="first-group"`. |
| `*` | `* { color: green; }` | Selecciona todos los elementos. |
| Elemento | `p { color: green; }` | Selecciona todos los elementos `<p>`. |
| Elemento1, elemento2, etc. | `p, h1 { color: green; }` | Selecciona todos los elementos `<p>` y `<h1>`. |

## 4. CSS Box Model

Cada elemento en HTML y CSS sigue el Modelo de Caja siguiente:

![Diagrama del modelo de caja: margin, border, padding y content](imagenes/pagina-11-01.png)

En el navegador, dependiendo del que sea puedes ver para el elemento que selecciones su modelo de caja con sus valores. Por ejemplo:

![Modelo de caja en las herramientas de desarrollo](imagenes/pagina-11-02.png)

Copia y pega el siguiente código HTML en `exercise-04.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.4</title>

    <link rel="stylesheet" href="css/exercise-04-style.css">
</head>

<body>
    <h1>Ejercicio 4</h1>

    <p>Modelo de Caja - Box Model</p>
</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-04-style.css`:

```css
* {
    margin: 0;
    padding: 0;

    /* Esto hace que el ancho y alto de los elementos incluya el padding y el borde */
    box-sizing: border-box;

    /* el comportamiento por defecto es content-box
    * content-box: el ancho y alto de los elementos sólo incluye el contenido, no el padding ni el borde
    * border-box: el ancho y alto de los elementos incluye el contenido, el padding y el borde
    */
}

h1 {
    text-align: center;
}

p {
    /* Contenido */
    text-align: center;
    background-color: skyblue;
    background-clip: content-box; /* El fondo solo se aplica al contenido */
    color: red;
    width: 800px;
    height: calc(16px + 32px + 48px + 32px + 16px);

    font-size: 48px;
    line-height: 1; /* La línea del texto ocupa exactamente el tamaño de la fuente */
    /* Hay que observar que las letras como g, j, etc con un rabito por debajo se salen */
    /* Por ello, dependiendo del navegador, por defecto es line-height: 1.2 para evitar ese problema */

    /* Borde */
    border-width: 16px;
    border-style: solid;
    border-color: rgb(0, 0, 0);

    /* shorthand o atajo
    * border: 16px solid rgb(0, 0, 0);
    */

    /* Padding */
    padding: 32px;

    /* Margen */
    margin-top: 33px;
    margin-right: 34px;
    margin-bottom: 35px;
    margin-left: 36px;

    /* shorthand o atajo
    *
    * En el sentido de las agujas del reloj, empezando por arriba
    * margin: 33px 34px 35px 36px;
    *
    * Si los valores fueran iguales, se podría simplificar
    * margin: 32px;
    *
    * Si los valores fueran iguales de dos en dos, se podría simplificar
    * primero los valores de arriba y abajo, y luego los de izquierda y derecha
    * margin: 32px 33px;
    *
    * Si los valores fueran iguales de tres en tres, se puede simplificar
    * primero el valor de arriba, luego los de izquierda y derecha, y por último el valor de abajo
    * margin: 32px 33px 34px;
    */
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 4: modelo de caja](imagenes/pagina-13-01.png)

Al pulsar F12 en el navegador y seleccionar el párrafo se puede ver el modelo de caja en acción con los valores de nuestro fichero CSS: (¿Ves los valores de margin, border, padding y contenido?)

![Inspección del modelo de caja con sus medidas](imagenes/pagina-13-02.png)

Es importante que mires los comentarios en el código. Te indico a continuación algunos aspectos interesantes:

En vez de escribir:

```css
margin-top: 33px;
margin-right: 34px;
margin-bottom: 35px;
margin-left: 36px;
```

Podrías escribir el siguiente atajo, donde los valores se escriben en sentido horario empezando por arriba:

```css
margin: 33px 34px 35px 36px;
```

Si los valores son iguales 2 a 2, es decir, arriba y abajo iguales, y derecha e izquierda iguales, se podría escribir:

```css
margin: 30px 40px;
```

Si los valores de izquierda y derecha fueran iguales, se podría escribir el valor de arriba, luego izquierda y derecha, y por último abajo:

```css
margin: 30px 40px 50px;
```

Otro aspecto importante es que hemos usado:

```css
box-sizing: border-box;
```

Con respecto a `box-sizing`:

- El comportamiento por defecto es `content-box`.
- `content-box`, hace que el ancho y alto de los elementos sólo incluya el contenido, no el padding ni el borde.
- `border-box`, hace que el ancho y alto de los elementos incluya el contenido, el padding y el borde.

**IMPORTANTE:** Se suele utilizar mucho `border-box` colocado dentro del selector universal, porque así resulta mucho más fácil cambiar las dimensiones de border y padding sin afectar al resto de la página.

### 4.1. CSS Outline

Copia y pega el siguiente código HTML en `exercise-04.1.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.4.1</title>

    <link rel="stylesheet" href="css/exercise-04.1-style.css">
</head>

<body>
    <h1>Ejercicio 4.1</h1>

    <p>Box Model - con outline</p>
</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-04.1-style.css`:

```css
h1 {
    text-align: center;
}

p {
    outline-style: dashed;
    outline-color: brown;
    outline-width: 4px;
    outline-offset: 20px;

    border: 4px dotted black;

    padding: 10px;

    font-size: 16px;
    line-height: 1;

    margin: 10px 50px;

    text-align: center;

    height: calc(4px * 2 + 10px * 2 + 16px);
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 4.1: outline](imagenes/pagina-15-01.png)

Si pulsas Ctrl + Shift +i ó alternativamente si pulsas F12, entonces se mostrará:

![Inspección del outline en herramientas de desarrollo](imagenes/pagina-15-02.png)

Observa lo siguiente:

- El outline del ejemplo es el de trazos de color marrón que se muestra superponiéndose al título `<h1>`.
    - `outline-color`, indica el color que en este caso es marrón (brown).
    - `outline-style`, que en este caso es a trazos (dashed).
    - `outline-width`, que es el ancho del outline.
    - `outline-offset`, es lo que se separa del borde y por eso se superpone al elemento `<h1>`, porque además el outline no pertenece realmente al elemento. Podría ser incluso negativo en cuyo caso estaría dentro del elemento.
- El outline se diferencia de los bordes en que:
    - Está fuera de las dimensiones del elemento. Ten en cuenta que si usamos `box-sizing`: `border-box` el border y el padding son parte del width y height del elemento.
    - Puede superponerse a otros elementos como en este caso se ha superpuesto al elemento `<h1>`.

## 5. Colores

Copia y pega el siguiente código HTML en `exercise-05.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.5</title>

    <link rel="stylesheet" href="css/exercise-05-style.css">
</head>

<body>
    <h1>Ejercicio 5</h1>

    <h2>Una lista ordenada coloreada</h2>
    <ol>
        <li>Preparar los apuntes de LND</li>
        <li>Corregir los exámenes de DSW</li>
        <li>Entregar las Programaciones</li>
        <li id="most-forgotten-one">No descuidar a la familia</li>
        <li>Escribir un correo a la Empresa del proyecto de Innovación</li>
        <li>Contestar los correos de IsardVDI</li>
    </ol>
</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-05-style.css`:

```css
ol {
    /* Uso de colores con su nombre de color */
    background-color: skyblue;

    /* Uso de colores RGB
        R - Red             - 0 a 255
        G - Green           - 0 a 255
        B - Blue            - 0 a 255
    */
    border: 5px solid rgb(0, 0, 0);

    /* Uso de colores HSL
        H - Hue             - 0 a 360 grados
        S - Saturation      - 0% a 100%
        L - Lightness       - 0% a 100%
    */
    color: hsl(200, 62%, 29%)
}

li#most-forgotten-one {
    /* Uso de colores Hexadecimales
        #RRGGBB - 00 a FF
    */
    color: #ff0000;
    font-weight: bold;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 5: colores](imagenes/pagina-17-01.png)

**IMPORTANTE:** Mira los comentarios para entender cómo funcionan los colores.

Prueba de forma interactiva los colores HSL, RGB y HEX aquí:

- `HSL`: <https://www.w3schools.com/css/css_colors_hsl.asp>
- `RGB`: <https://www.w3schools.com/css/css_colors_rgb.asp>
- `HEX`: <https://www.w3schools.com/css/css_colors_hex.asp>

## 6. CSS en línea, interno y externo.

Copia y pega el siguiente código HTML en `exercise-06.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.6</title>

    <!-- Estilos internos -->
    <style>
        tr:nth-child(even) {
            background-color: lightblue;
        }
    </style>

    <!-- Estilos externos -->
    <link rel="stylesheet" href="css/exercise-06-style.css">
</head>

<body>
    <h1>Ejercicio 6</h1>

    <table>
        <!-- Estilos en línea -->
        <caption style="color: green; font-style: italic">
            <strong>Marcas de Coches</strong>
        </caption>
        <thead>
            <tr>
                <th>Marca</th>
                <th>Modelo</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Seat</td>
                <td>600</td>
            </tr>
            <tr>
                <td>Fiat</td>
                <td>Panda</td>
            </tr>
            <tr>
                <td>Ford</td>
                <td>Mustang</td>
            </tr>
            <tr>
                <td>Peugeot</td>
                <td>205</td>
            </tr>
            <tr>
                <td>Mercedes</td>
                <td>Classic</td>
            </tr>
        </tbody>
        <tfoot>
            <tr style="border-bottom-width: 0">
                <td colspan="2" style="text-align: center; padding-top: 1em;">
                    <strong>Nota:</strong>Muy Vintage
                </td>
            </tr>
        </tfoot>
    </table>
</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-06-style.css`:

```css
table {
    margin: 0 auto;
    width: 50%;
    border-collapse: collapse;
}

tr {
    border-bottom: 2px solid black;
}

td{
    text-align: center;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 6: tabla con estilos](imagenes/pagina-19-01.png)

Los estilos pueden ser:

- `En línea`, van dentro del atributo style de un elemento. Se usan, por ejemplo, en el elemento `<tr>` dentro del elemento `<tfoot>`.
- `Internos`, van dentro del elemento `<style>` dentro del elemento `<head>`. Fíjate en el ejemplo.
- `Externos`, van en un fichero externo, con extensión .css. Se asocian con el elemento `<link>` en el fichero HTML. Fíjate en el ejemplo.

**IMPORTANTE:** Se deberían usar estilos externos siempre que sea posible. Los estilos en línea sólo se deberían usar de forma muy puntual.

En este ejemplo hay además muchos aspectos interesantes:

- Hay una `pseudoclase`: El selector se aplica a todos los elementos `<tr>` que ocupen una posición par (even en inglés).

```html
<style>
    tr:nth-child(even) {
        background-color: lightblue;
    }
</style>
```

- `border-bottom-width`, sirve para indicar que el ancho del borde de abajo de una fila de una tabla sea 0, es decir que no se muestre:

```html
<tr style="border-bottom-width: 0">
```

- `border-collapse`, tiene valor por defecto separate, que haría que una tabla con bordes te saliese así:

![Tabla con bordes separados](imagenes/pagina-20-01.png)

En este dibujo cada `<td>` ó `<th>`, siguiendo el modelo de cajas, tiene su propio borde y por eso aparece un borde para cada celda de la tabla, o sea para cada `<td>` ó `<th>`.

Si quieres que todos esos espacios desaparezcan puedes usar la propiedad `border-collapse` como hemos utilizado en nuestro ejemplo:

![Tabla con bordes colapsados](imagenes/pagina-20-02.png)

## 7. Imágenes.

### 7.1. Imágenes en background

Copia y pega el siguiente código HTML en `exercise-07.1.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.7.1</title>

    <link rel="stylesheet" href="css/exercise-07.1-style.css">
</head>

<body>
    <h1>Ejercicio 7.1</h1>

    <div class="container">

    </div>
</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-07.1-style.css`:

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.container {
    height: 100vh;
    width: 100vw;

    background-image: url(../img/guguy.jpg);
    background-repeat: no-repeat;
    background-size: contain;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 7.1: imagen de fondo](imagenes/pagina-21-01.png)

Aquí hay muchas cosas interesantes que analizar:

- `<div>`, es un elemento que sirve para estructurar un conjunto de elementos agrupándolos por ejemplo.
- En este caso hemos colocado una imagen como fondo de un elemento `<div>`. Para ello hemos usado el atributo `background-image`.
- `background-repeat`, indica qué hacer cuando hay espacio de sobra. Nosotros hemos usado el valor no-repeat para que no se repita la imagen en caso de que haya espacio para mostrarla repetida.
- `background-size`: contain, hace que la imagen se adapte para poderse mostrar de forma entera en el espacio disponible.
- `height: 100vh`, indica, en este ejemplo, que se usa para el `<div>` el 100% del alto visible, o sea, del view port height (vh). El view port es la parte del navegador que está visible.
- `width: 100vw`, indica, en este ejemplo, que se usa para el `<div>` el 100% del ancho visible, o sea, del view port width (vw). El view port es la parte del navegador que está visible.

Ya lo hemos visto anteriormente pero fíjate:

- Estamos usando el `selector universal “*”` para normalizar, es decir para eliminar los valores por defecto que cada navegador tiene por defecto.

> **Observa y prueba**
> Quita el selector universal del fichero CSS en este ejemplo usando el navegador Firefox. ¿Ves los estilos que usa por defecto el Mozilla Firefox?

### 7.2. Iconos

Copia y pega el siguiente código HTML en `exercise-07.2.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.7.2</title>

    <link rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=rocket_launch" />
    <link rel="stylesheet" href="css/exercise-07.2-style.css">
</head>

<body>
    <h1>Ejercicio 7.2</h1>

    <div>
        Esto es un Cohete:
        <span class="material-symbols-outlined">
            rocket_launch
        </span>
    </div>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-07.2-style.css`:

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

div {
    color: blue;
    border: 5px dashed red;
    margin: 50px 50px;
    padding: 50px;
    text-align: center;
}

.material-symbols-outlined {
  font-variation-settings:
  'FILL' 0,
  'wght' 400,
  'GRAD' 0,
  'opsz' 24;

  color: green;
  font-size: 50px;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 7.2: icono de cohete](imagenes/pagina-23-01.png)

Hay muchas maneras de añadir iconos a tu sitio web. Algunos ejemplos interesantes para ello son:

- `Font Awesome`: <https://fontawesome.com/search>
- `Bootstrap`: <https://icons.getbootstrap.com/>
- `Google icons`: <https://fonts.google.com/icons>

En este ejercicio estás usando los iconos de Google.

Prueba tú a añadir un nuevo icono. Para ello vete a la página de Google icons y busca un icono sobre lo que quieras. Yo muestro aquí cómo encontré el icono del cohete del ejemplo.

Observa como copié los dos códigos de la derecha que luego coloqué respectivamente en el `<head>` de mi HTML y en mi CSS:

![Código CSS y HTML para incorporar el icono de Google](imagenes/pagina-24-01.png)

Si haces un poco de scroll llegas a dónde se muestra a continuación para copiar el código del icono para colocar en el fichero HTML:

![Código del icono rocket_launch](imagenes/pagina-24-02.png)

Aquí hay muchas cosas interesantes que analizar:

- `<link>`, es el elemento que descarga el icono de Internet. Es muy importante colocar tus estilos siempre dentro del elemento `<head>`. Si lo pones por ejemplo al final del fichero antes del cierre del body, entonces tendrás el efecto FOUC.

Efecto FOUC (Flash of Unstyled Content): El navegador lee el archivo HTML de arriba a abajo. Si los estilos están al final, el navegador pintará primero la página sin ningún diseño (puro texto plano y feo) y, un instante después, cuando cargue el CSS, la rediseñará de golpe. Esto genera un parpadeo visual muy molesto para el usuario.

- `<link>`, también es muy importante que coloques tus estilos personales siempre después de los que importes. Así tus estilos tendrán prioridad sobre los de las librerías que importas cuando las reglas tengan la misma importancia y especificidad. MUY IMPORTANTE.
- `<div>`, es un elemento en bloque que permite agrupar otros elementos.
- `<span>`, es un elemento en línea que permite agrupar dentro otros elementos en línea.

> **Observa**
> Observa cómo he podido dar estilos al icono de Google del cohete. Prueba a cambiarle el color y el tamaño. ¿Lo has conseguido?

### 7.3. Imágenes usando un contenedor div y el atributo CSS `object-fit`.

Copia y pega el siguiente código HTML en `exercise-07.3.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.7.3</title>

    <link rel="stylesheet" href="css/exercise-07.3-style.css">
</head>

<body>
    <h1>Ejercicio 7.3</h1>

    <div class="container">
        <img id="guguy" src="img/guguy.jpg" alt="guguy">
    </div>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-07.3-style.css`:

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background-color: lightyellow;
}

.container {
    width: 75vw;
    height: 75vh;
    margin: 7vh auto;

    border: 10px dotted black;
}

div.container img#guguy {
    width: 100%;
    height: 100%;

    object-fit: cover;
}
```

El resultado en el navegador es el siguiente dependiendo de si usas cover ó contain

**`object-fit: cover`**

![Resultado usando object-fit: cover](imagenes/pagina-26-01.png)

**`object-fit: contain`**

![Resultado usando object-fit: contain](imagenes/pagina-26-02.png)

> **Observa**
> Lo más interesante de este ejercicio es que pruebes redimensionando la página con los dos valores. De esta manera terminarás entendiendo que cover hace que la imagen cubra su contenedor a costa de cortar las partes que no caben en el contenedor, mientras que contain hace que el contenedor contenga la imagen entera a costa de dejar espacios vacíos.

## 8. Elemento `<div>` vs `<span>`

Este apartado es simplemente para repasar que:

- `<div>` es un elemento en bloque que sirve para contener otros elementos en bloque y en línea.
- `<span>` es un elemento en línea que sirve para contener otros elementos en línea.

Esto ya lo hemos visto anteriormente en este tutorial.

## 9. Usar el atributo display para comprender los elementos en bloque (block), en línea (inline) y en línea-bloque (`inline-block`).

Copia y pega el siguiente código HTML en `exercise-09.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.9</title>

    <link rel="stylesheet" href="css/exercise-09-style.css">
</head>

<body>

    <h1>Ejercicio 9</h1>

    <h2>display: inline</h2>
    <div>Las Islas Canarias son un archipiélago español situado en el océano Atlántico. Sus
      paisajes volcánicos ofrecen una gran belleza natural. <span class="a">Gran Canaria</span>
      y <span class="a">Fuerteventura</span> destacan por sus playas y sus paisajes.</div>

    <h2>display: inline-block</h2>
    <div>Las Islas Canarias son un archipiélago español situado en el océano Atlántico. Sus
      paisajes volcánicos ofrecen una gran belleza natural. <span class="b">Gran Canaria</span>
      y <span class="b">Fuerteventura</span> destacan por sus playas y sus paisajes.</div>

    <h2>display: block</h2>
    <div>Las Islas Canarias son un archipiélago español situado en el océano Atlántico. Sus
      paisajes volcánicos ofrecen una gran belleza natural. <span class="c">Gran Canaria</span>
      y <span class="c">Fuerteventura</span> destacan por sus playas y sus paisajes.</div>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-09-style.css`:

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background-color: lightyellow;
}

span.a {
  display: inline; /* Valor por defecto para span */
  padding: 5px;
  border: 2px solid red;
}

span.b {
  display: inline-block;
  width: 200px;
  height: 35px;
  padding: 5px;
  border: 2px solid red;
}

span.c {
  display: block;
  width: 100px;
  height: 35px;
  padding: 5px;
  border: 2px solid red;
}
```

El resultado en el navegador es el siguiente:

![Comparación de inline, inline-block y block](imagenes/pagina-28-01.png)

Ten en cuenta que:

- Los `elementos en línea (inline)`, no empiezan en una nueva línea y cogen sólo el ancho que necesitan. No se les puede aplicar los atributos CSS width y height, ni tampoco `margin-top` y `margin-bottom`.
- Los `elementos en bloque (block)`, siempre comienzan en una nueva línea y cogen todo el ancho disponible estirándose para ocupar toda la línea. Sí se les puede aplicar width y height, así como `margin-top` y `margin-bottom`, pero en cualquier caso ocupan toda la línea. Aunque más adelante veremos que este comportamiento se puede modificar con flex.
- Los `elementos inline-block`, son elementos que se comportan como elementos en línea pero a los que se les puede cambiar el tamaño con width y height, así como aplicarles `margin-top` y `margin-bottom`.

## 10. `display: none` vs `visibility:hidden`

Copia y pega el siguiente código HTML en `exercise-10.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.10</title>

    <link rel="stylesheet" href="css/exercise-10-style.css">
</head>

<body>

    <h1>Ejercicio 10</h1>

    <h2>Ejemplo de display:none</h2>
    <a class="with-display-none" href="https://www.google.com">Ir a Google</a>

    <h2>Ejemplo de display:block</h2>
    <a class="with-display-block" href="https://www.google.com">Ir a Google</a>

    <h2>Ejemplo de visibility:hidden</h2>
    <a class="with-visibility-hidden" href="https://www.google.com">Ir a Google</a>

    <h2>Ejemplo de visibility:visible</h2>
    <a class="with-visibility-visible" href="https://www.google.com">Ir a Google</a>

    <p>Otra etiqueta inmediatamente detrás para mostrar que el elemento anterior ocupa un
espacio</p>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-10-style.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: lightyellow;
}

h1 {
  text-align: center;
  margin: 16px auto;
}

.with-display-none {
  display: none;
}

.with-display-block {
  display: block;
}

.with-visibility-hidden {
  visibility: hidden;
}

.with-visibility-visible {
  visibility: visible;
}
```

El resultado en el navegador es el siguiente:

![Comparación de display: none y visibility: hidden](imagenes/pagina-30-01.png)

Ten en cuenta que:

- `display: none`, oculta un elemento y no queda ni el espacio.
- `display: block`, muestra un elemento para que se muestre como un elemento en bloque.
- `visibility: hidden`, oculta un elemento se queda el espacio que ocupa.
- `visibility: visible`, muestra un elemento.

**IMPORTANTE:** `display: none` oculta un elemento sin dejar el espacio que ocupa, mientras que `visibility: hidden` oculta un elemento pero el espacio que ocupa sigue estando ahí.

## 11. Uso de fuentes de texto

### 11.1. Familias de fuentes genéricas

En CSS veremos cinco familias de fuentes genéricas clásicas:

- `Fuentes Serif (con remates)` - Tienen pequeños trazos en los extremos de cada letra. Transmiten una sensación de formalidad y elegancia.
- `Fuentes Sans-serif (sin remates)` - Tienen líneas limpias, sin pequeños trazos adicionales. Ofrecen una apariencia moderna y minimalista.
- `Fuentes Monospace (monoespaciadas)` - Todas las letras tienen el mismo ancho fijo. Crean una apariencia mecánica.
- `Fuentes Cursive (cursivas)` - Imitan la escritura a mano de las personas.
- `Fuentes Fantasy (fantasía)` - Son fuentes decorativas y creativas, con diseños originales y divertidos.

### 11.2. Serif vs sans-serif

Las fuentes serif tienen remates (serif) en los extremos de las letras, como Times New Roman, mientras que las fuentes sans-serif, como Helvetica, no tienen esos remates (o serif).

![Diferencia entre fuentes serif y sans-serif](imagenes/pagina-31-01.png)

### 11.3. Ejemplo con fuentes con fallbacks

Copia y pega el siguiente código HTML en `exercise-11.3.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.11.3</title>

    <link rel="stylesheet" href="css/exercise-11.3-style.css">
</head>

<body>

    <h1>Ejercicio 11.3</h1>

    <h2>Tipos de fuentes CSS</h2>

    <p class="serif">Texto con fuente Serif</p>
    <p class="sans-serif">Texto con fuente Sans-serif</p>
    <p class="monospace">Texto con fuente Monospace</p>
    <p class="cursive">Texto con fuente Cursive</p>
    <p class="fantasy">Texto con fuente Fantasy</p>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-11.3-style.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: lightyellow;
}

h1,
h2 {
  text-align: center;
  margin: 16px auto;
}

p {
  font-size: xx-large;
  margin: 16px auto;
}

.serif {
  font-family: "Times New Roman", Georgia, serif;
}

.sans-serif {
  font-family: Arial, Helvetica, sans-serif;
}

.monospace {
  font-family: "Courier New", Consolas, monospace;
}

.cursive {
  font-family: "Brush Script MT", "Lucida Handwriting", cursive;
}

.fantasy {
  font-family: Papyrus, Copperplate, fantasy;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 11.3: familias de fuentes](imagenes/pagina-32-01.png)

**IMPORTANTE:** Añade al menos 3 fuentes de menos genérica a más, para el caso en que el equipo local no tenga una fuente haya al menos 2 fallbacks.

### 11.4. Ejemplos de cada tipo de fuente genérica que sea Web Safe.

Trata de usar fuentes que sean “Web Safe Fonts”, es decir, fuentes ampliamente disponibles en distintos sistemas y dispositivos.

Como no hay fuentes Web Safe 100%, es por lo que hay que utilizar fuentes de “backup” en la propiedad “`font-family`” que vimos anteriormente. En inglés se les suele llamar fallbacks.

![Ejemplos visuales de las cinco familias genéricas de fuentes](imagenes/pagina-33-01.png)

| Familia | Ejemplos de fuentes |
| --- | --- |
| `Serif` | Times New Roman, Georgia, Garamond |
| `Sans-serif` | Arial, Helvetica, Verdana |
| `Monospace` | Courier New, Consolas, Monaco |
| `Cursive` | Brush Script MT, Comic Sans MS, Lucida Handwriting |
| `Fantasy` | Impact, Papyrus, Copperplate |

### 11.5. Fuentes de Google

Las fuentes de Google son muy interesantes. Las puedes descargar directamente del link del pantallazo usando su buscador de fuentes:

![Buscador de Google Fonts](imagenes/pagina-34-01.png)

Accede a [Google Fonts](https://fonts.google.com/).

### 11.6. Emparejamiento de fuentes

Elegir fuentes que queden bien una con otra es parecido a salir de fiesta y ponerte unos pantalones que queden bien con una camisa.

En los sitios web se suelen elegir 2 fuentes principales, para que tu sitio web no resulte un potaje de fuentes que no pegan unas con otras.

Hay muchas webs de emparejamiento de fuentes que te ayudan con esta tarea. Aquí tienes un ejemplo:

<https://www.monotype.com/es/font-pairing>

## 12. Pseudo clases

Una pseudo clase CSS define un estilo para un estado especial de un elemento.

- Pseudo clases interactivas, aplican estilos según interactúa el usuario:
    - `:hover` - Cuando el cursor del ratón se sitúa sobre un elemento.
    - `:focus` - Cuando un elemento recibe el foco.
    - `:active` - Cuando un elemento está siendo activado (por ejemplo, mientras se mantiene pulsado el botón del ratón).
    - `:link` - Enlaces que todavía no han sido visitados.
    - `:visited` - Enlaces que ya han sido visitados.
- Pseudo clases estructurales, que seleccionan elementos en función de su posición en el árbol del documento:
    - `:first-child` - Selecciona el primer hijo de su elemento padre.
    - `:last-child` - Selecciona el último hijo de su elemento padre.
    - `:nth-child(n)` - Selecciona un elemento según su posición (n) entre los hijos de su elemento padre.

Copia y pega el siguiente código HTML en `exercise-12.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.12</title>

    <link rel="stylesheet" href="css/exercise-12-style.css">
</head>

<body>

    <h1>Ejercicio 12</h1>

    <h2>Aplicar estilos a un enlace según su estado</h2>

    <p><strong><a href="https://www.google.com" target="_blank">Esto es un
enlace</a></strong></p>

    <br>
    <h2>El orden de definición en CSS es IMPORTANTE:</h2>
    <ul>
        <li>a:hover DEBE aparecer después de a:link y a:visited.</li>
        <li>a:active DEBE aparecer después de a:hover.</li>
    </ul>

    <br>
    <h2>Ten en cuenta lo siguiente:</h2>
    <ul>
        <li>ROJO, Enlace no visitado (a:link)</li>
        <li>VERDE, Enlace visitado (a:visited)</li>
        <li>ROSA, Ratón sobre el enlace (a:hover)</li>
        <li>AZUL, Enlace activo (a:active)</li>
    </ul>
</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-12-style.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: lightyellow;
}

h1,
h2 {
  text-align: center;
  margin: 16px auto;
}

/* Enlace no visitado */
a:link {
  color: red;
}

/* Enlace visitado */
a:visited {
  color: green;
}

/* Ratón sobre el enlace */
a:hover {
  color: hotpink;
}

/* Enlace activo */
a:active {
  color: blue;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 12: pseudoclases](imagenes/pagina-36-01.png)

## 13. Pseudo elementos

Un pseudo elemento CSS define un estilo para una parte de un elemento.

- Pseudo elementos de texto, permiten aplicar estilos a partes específicas del contenido de un texto:
    - `::first-line` - Aplica estilos a la primera línea de un texto.
    - `::first-letter` - Aplica estilos a la primera letra de un texto
- Pseudo elementos de contenido, permiten insertar o aplicar estilos a contenido generado o a partes específicas de un elemento:
    - `::before` - Inserta contenido antes del contenido de un elemento.
    - `::after` - Inserta contenido después del contenido de un elemento.
    - `::marker` - Aplica estilos a los marcadores de los elementos de una lista (viñetas o números).
    - `::selection` - Aplica estilos al texto seleccionado por el usuario.
    - `::backdrop` - Aplica estilos al fondo que aparece detrás de determinados elementos, como los cuadros de diálogo modales

Copia y pega el siguiente código HTML en `exercise-13.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.13</title>

    <link rel="stylesheet" href="css/exercise-13-style.css">
</head>

<body>

    <h1>Ejercicio 13</h1>

    <h2>Aplicar estilos a un enlace según su estado</h2>

    <p class="tale">Érase una vez un profesor que...</p>

    <p class="like">Me gusta bastante.</p>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-13-style.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: lightyellow;
}

h1,
h2 {
  text-align: center;
  margin: 16px auto;
}

p{
  margin-bottom: 2em;
}

p.tale::first-letter {
  color: red;
  font-size: xx-large;
}

.like::after {
  content: "";
  display: inline-block;
  width: 30px;
  height: 30px;
  background-image: url(../img/thumb-up.png);
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  vertical-align: middle;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 13: pseudoelementos](imagenes/pagina-38-01.png)

## 14. Unidades de medida CSS

Las unidades CSS se utilizan para definir la longitud y el tamaño de diversas propiedades.

Varias propiedades CSS aceptan valores de «longitud», como `font-size`, width, margin, padding, border, etc.

CSS tiene dos tipos de unidades:

- `Unidades absolutas` de CSS
    - Las unidades absolutas son fijas, y la longitud expresada en cualquiera de ellas tendrá exactamente el tamaño especificado.
    - Las unidades absolutas no se ajustan automáticamente al tamaño de la pantalla. Para el diseño web adaptable conviene combinarlas con unidades relativas. Son especialmente útiles para medidas precisas y para estilos de impresión.
    - La unidad absoluta más utilizada es px (píxeles).
- `Unidades relativas` de CSS:
    - Las unidades relativas especifican una longitud en relación con otra propiedad de longitud (como el elemento padre, el elemento raíz o el área visible de la página en el navegador, también llamada viewport).
    - Las unidades de longitud relativas se adaptan mejor a los diferentes tamaños de pantalla, lo que las hace ideales para el diseño web adaptable (responsive design).
    - Las dos unidades relativas más utilizadas son em y rem.

### 14.1. Unidades absolutas más usadas

| Unidad | Nombre | Descripción |
| --- | --- | --- |
| `px` | `Píxeles` | La unidad absoluta más utilizada para pantallas (1px = 1/96 de pulgada). |
| `cm` | `Centímetros` | Se utiliza principalmente en hojas de estilo para impresión. |
| `mm` | `Milímetros` | Se utiliza principalmente en hojas de estilo para impresión. |
| `in` | `Pulgadas` | Se utiliza principalmente en impresión (1in = 96px = 2,54cm). |
| `pt` | `Puntos` | Unidad tipográfica (1pt = 1/72 de pulgada). |
| `pc` | `Picas` | Unidad utilizada en impresión (1pc = 12pt). |

### 14.2. Unidades relativas más usadas

| Unidad | Descripción |
| --- | --- |
| `em` | Relativa al tamaño de fuente del elemento; en la propiedad `font-size`, al tamaño de fuente del elemento padre. |
| `rem` | Relativa al tamaño de fuente del elemento raíz HTML. |
| `vw` | Relativa al 1 % del ancho del viewport. 100vw = ancho completo del viewport. |
| `vh` | Relativa al 1 % de la altura del viewport. 100vh = altura completa del viewport. |
| `vmin` | Relativa al 1 % de la dimensión más pequeña del viewport. |
| `vmax` | Relativa al 1 % de la dimensión más grande del viewport. |
| `%` | Relativa a un valor de referencia que depende de la propiedad (frecuentemente, el tamaño del contenedor). |
| `fr` | Unidad fraccionaria de CSS Grid. 1fr equivale a una parte del espacio disponible. |
| `ch` | Relativa al ancho del carácter «0» (cero) de la fuente utilizada. |

**Nota:** El viewport es el área visible de una página web dentro de la ventana del navegador.

### 14.3. Un ejemplo con lo que usaremos: únicamente px, em y rem

Copia y pega el siguiente código HTML en `exercise-14.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.14</title>

    <link rel="stylesheet" href="css/exercise-14-style.css">
</head>

<body>

    <h1>Ejercicio 14</h1>

    <h2>Ejemplos de px, em y rem</h2>

    <p class="pixels">Este texto tiene un tamaño de 20px.</p>

    <div class="container">

        <div class="box">
            <p class="pixels">Este texto tiene un tamaño de 20px.</p>
        </div>

        <div class="box parent-em">
            <p class="pixels">Este texto tiene un tamaño de 20px.</p>
            <p class="em">Este texto tiene un tamaño de 1.5em.</p>
        </div>

        <div class="box">
            <p class="pixels">Este texto tiene un tamaño de 20px.</p>
            <p class="rem">Este texto tiene un tamaño de 1.5rem.</p>
        </div>

    </div>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-14-style.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: lightyellow;
}

h1,
h2 {
  text-align: center;
  margin: 16px auto;
}

html {
  font-size: 16px;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  margin: 30px;
  background-color: #f4f4f4;
}

.container {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.box {
  background-color: white;
  border: 2px solid #333;
  border-radius: 8px;
  padding: 20px;
  flex: 1;
  min-width: 180px;
}

/* Ejemplo con px */
.pixels {
  font-size: 20px;
  margin-bottom: 10px;
}

/* Ejemplo con em */
.parent-em {
  font-size: 20px;
}

.em {
  font-size: 1.5em;
}

/* Ejemplo con rem */
.rem {
  font-size: 1.5rem;
}
```

El resultado en el navegador es el siguiente:

![Resultado del ejercicio 14: medidas px, em y rem](imagenes/pagina-42-01.png)

¿Cuál es la explicación?

- 20px, es una medida absoluta y son 20px sí o sí dónde quiera que esté.
- 1.5em = 20px * 1.5 = 30px, porque la unidad em se calcula en este caso como 1.5 veces el `font-size` del elemento padre.
- 1.5rem = 16px * 1.5 = 24px, porque la unidad rem se calcula en este caso como 1.5 veces el `font-size` del elemento html.

**IMPORTANTE:** Ten en cuenta que hay que tener también en cuenta para el texto el `line-height` cuyo valor normal suele ser 1.2.

Otros aspectos a destacar en este ejemplo:

- `border-radius`: consigue una esquina redondeada. ¿lo ves en el ejemplo?
- `min-width`: el elemento puede ser más ancho, pero no más estrecho.
- `max-width`: el elemento nunca puede ser más ancho, pero sí más estrecho.
- `flex`, `gap` y `flex-wrap`: Lo vemos en próximos apartados con detalle. De momento piensa, fijándote en el dibujo, en una forma de colocar los elementos en una dimensión dónde hay un contenedor de color lila, `<div class="container">`, unas cajas de color naranja,  `<div class="box">`, y el espacio entre las cajas es el gap (espacio en español).

![Contenedor flex con cajas](imagenes/pagina-42-02.png)

### 14.4. Uso de las medidas más usuales: px, rem, em, %, vw, vh, vmin y vmax (límitate a estas salvo casos muy raros)

**Regla fácil de recordar para el uso de las medidas más usuales:**

- `px` → Precisión.
- `rem` → Tamaños generales.
- `em` → Depende del texto. Para que crezca o disminuya bien.
- `%` → Depende del contenedor.
- `vw` y `vh` → Ancho y alto de la ventana.
- `vmin` y `vmax` → Dimensión menor y mayor de la ventana.

La siguiente tabla lo muestra con más detalle:

| Unidad | ¿Cuándo utilizarla? | Ejemplos de uso |
| --- | --- | --- |
| `px` | Para medidas precisas. | Bordes, esquinas redondeadas. |
| `rem` | Para tamaños generales de la página. | Textos, márgenes, padding, separaciones. |
| `em` | Para medidas que dependen del tamaño del texto. | Padding de botones, iconos. |
| `%` | Para tamaños relativos al contenedor. | Ancho de cajas, imágenes. |
| `vw` | Para tamaños relativos al ancho de la ventana. | Secciones que ocupan todo el ancho. |
| `vh` | Para tamaños relativos a la altura de la ventana. | Secciones que ocupan toda la altura. |
| `vmin` | Para tamaños relativos a la dimensión más pequeña de la ventana. | Elementos que deben adaptarse a pantallas verticales y horizontales. |
| `vmax` | Para tamaños relativos a la dimensión más grande de la ventana. | Elementos que deben destacar en pantallas grandes. |

## 15. Media Queries

### 15.1. Diseño responsive

El diseño web responsive (o adaptable) es una técnica de diseño web que permite que una página se adapte automáticamente a diferentes tamaños de pantalla y dispositivos, como móviles, tabletas y ordenadores, para ofrecer una correcta visualización y una buena experiencia de usuario.

Para conseguirlo, se utilizan técnicas CSS como las Media Queries, las unidades relativas y los diseños flexibles.

**IMPORTANTE:** Se llama diseño responsive web mobile first  y consiste en diseñar primero la página para pantallas pequeñas (móviles) y después adaptarla progresivamente a pantallas más grandes, como tabletas y ordenadores.

### 15.2. Ejemplo responsive usando media queries (muy básico)

Copia y pega el siguiente código HTML en `exercise-15.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.15</title>

    <link rel="stylesheet" href="css/exercise-15-style.css">
</head>

<body>

    <header>
        <nav>
            <a href="#">Inicio</a>
            <a href="#">Servicios</a>
            <a href="#">Contacto</a>
        </nav>
    </header>

    <main>
        <h1>Ejercicio 15</h1>
        <h2>Mi página responsive</h2>
        <p>
            Cambia el ancho de la ventana para
            ver cómo se adapta esta página.
        </p>
    </main>

    <footer>
        <p>Ejemplo de Media Queries</p>
    </footer>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-15-style.css`:

```css
/* Móvil */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 20px;
  font-family: Arial, sans-serif;
  background-color: olive;
  color: white;
}

header,
main,
footer {
  padding: 20px;
  margin-bottom: 15px;
  border: 2px solid currentColor;
}

h1 {
  font-size: 1.5rem;
}

nav a {
  display: block;
  padding: 10px;
  margin-bottom: 5px;
  background-color: rgba(0, 0, 0, 0.2);
  text-decoration: none;
}

/* Tablet en adelante: desde 768px */
@media screen and (min-width: 768px) {
  body {
    background-color: blue;
    color: white;
  }

  h1 {
    font-size: 2rem;
  }

  nav a {
    display: inline-block;
  }
}

/* Pantalla de PC de Escritorio: desde 992px */
@media screen and (min-width: 992px) {
  body {
    background-color: tan;
    color: black;
  }

  h1 {
    font-size: 3rem;
  }

  main {
    width: 80%;
    margin: 0 auto 15px;
  }
}
```

El resultado en el navegador es el siguiente: (Fíjate que he usado las herramientas del desarrollador, pulsando Ctrl + Shift + i ó F12, y luego pulsando las opciones para elegir el dispositivo que se muestran)

- Tamaño de móvil (menos de 768 px):

![Vista móvil](imagenes/pagina-46-01.png)

- Tamaño de tablet (desde 768 px y menos de 992 px):

![Vista tablet](imagenes/pagina-46-02.png)

- Tamaño de ordenador (desde 992 px):

![Vista de ordenador](imagenes/pagina-46-03.png)

### 15.3. Diseño Web Responsive Mobile First

Observa la mecánica aquí donde he colapsado los elementos:

![Esquema mobile first: estilos base, estilos para tablet y estilos para ordenador](imagenes/pagina-47-01.png)

Los estilos se aplican por orden:

- **Móvil (menos de 768 px):** estilos base del principio del fichero.
- **Tablet (desde 768 px y menos de 992 px):** estilos del móvil y las reglas de la tablet.
- **Ordenador (desde 992 px):** estilos del móvil, de la tablet y del ordenador.

```css
/* Móvil: estilos base */

/* Tablet en adelante */
@media screen and (min-width: 768px) {
    /* Estilos de tablet */
}

/* Escritorio en adelante */
@media screen and (min-width: 992px) {
    /* Estilos de escritorio */
}
```

### 15.4. Diseño Web Responsive Desktop First

Observa la mecánica aquí dónde he colapsado los elementos. Fíjate que es justo lo contrario de lo que vimos para el mobile first, es decir, empezamos con el tamaño de pantalla de Escritorio, y vamos añadiendo los estilos primero para las tablets, y luego para los móviles.

```css
/* Pantalla de PC de Escritorio: más de 992px */



/* Tablet: hasta 992px */
/* Debes tener en cuenta los estilos añadidos para PC anteriormente */
@media screen and (max-width: 992px) {

}

/* Móvil: hasta 768px */
/* Debes tener en cuenta los estilos añadidos anteriormente para PC
   y también los que incluiste para Tablet anteriormente */
@media screen and (max-width: 768px) {

}
```

## 16. Flexbox

Flexbox es un modelo de diseño CSS que permite organizar elementos horizontal o verticalmente dentro de un contenedor, de forma flexible y adaptable a diferentes tamaños de pantalla.

En Flexbox siempre hay un contenedor que tiene dentro cajas.

![Contenedor Flexbox con tres cajas](imagenes/pagina-48-01.png)

Flexbox se usa para un diseño en una sola dimensión que puede ser con filas o con columnas.

![Flexbox en filas y columnas](imagenes/pagina-49-01.png)

En flexbox hay siempre un eje principal y un eje secundario.

![Eje principal y eje transversal de Flexbox](imagenes/pagina-49-02.png)

En el dibujo anterior el eje principal es el horizontal y el secundario es el vertical. Pero podríamos también trabajar al revés con el vertical como el principal y el horizontal como el secundario.

### 16.1. Ejemplo para disponer cajas horizontalmente (row) o verticalmente (columna).

Copia y pega el siguiente código HTML en `exercise-16.1.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.16.1</title>

    <link rel="stylesheet" href="css/exercise-16.1-style.css">
</head>

<body>

    <main>
        <h1>Ejercicio 16.1</h1>

        <h2>Cajas en 1 fila</h2>
        <div class="container row">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>

        <h2>Cajas en 1 columna</h2>
        <div class="container column">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>
    </main>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-16.1-style.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

h1,
h2 {
  text-align: center;
  margin: 2rem auto;
}

.container {
  display: flex;
  gap: 10px;
  padding: 15px;
  background-color: #eeeeee;
  margin-bottom: 20px;
}

.row {
  flex-direction: row;
}

.column {
  flex-direction: column;
}

.box {
  background-color: royalblue;
  color: white;
  padding: 20px;
  text-align: center;
}
```

El resultado es el siguiente:

![Resultado del ejercicio 16.1: row y column](imagenes/pagina-51-01.png)

Ten en cuenta lo siguiente:

- En el contenedor hemos colocado los siguientes estilos:
    - `display: flex`, que indica que estamos usando flex.
    - `gap`, que es el espacio que hay entre cajas. Sólo entre las cajas y no entre las cajas y el contenedor.
    - `flex-direction`, que indica si las cajas se distribuyen horizontalmente (row) o verticalmente (column)

### 16.2. Ejemplo para distribuir las cajas en el eje principal.

Copia y pega el siguiente código HTML en `exercise-16.2.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.16.2</title>

    <link rel="stylesheet" href="css/exercise-16.2-style.css">
</head>

<body>

    <main>
        <h1>Ejercicio 16.2</h1>

        <h2>Uso de justify-content</h2>

        <h3>flex-start</h3>
        <div class="container start">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>

        <h3>center</h3>
        <div class="container center">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>

        <h3>flex-end</h3>
        <div class="container end">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>

        <h3>space-between</h3>
        <div class="container space-between">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>

        <h3>space-around</h3>
        <div class="container space-around">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>

        <h3>space-evenly</h3>
        <div class="container space-evenly">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>
    </main>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-16.2-style.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

h1,
h2 {
  text-align: center;
  margin: 2rem auto;
}

.container {
  display: flex;
  background-color: #eeeeee;
  padding: 10px;
  margin-bottom: 15px;
  gap: 1rem;
}

.box {
  background-color: teal;
  color: white;
  padding: 15px;
  margin: 0;
}

.start {
  justify-content: flex-start;
}

.center {
  justify-content: center;
}

.end {
  justify-content: flex-end;
}

.space-between {
  justify-content: space-between;
}

.space-around {
  justify-content: space-around;
}

.space-evenly {
  justify-content: space-evenly;
}
```

El resultado es el siguiente:

![Resultado del ejercicio 16.2: valores de justify-content](imagenes/pagina-54-01.png)

Ten en cuenta lo siguiente:

- En el contenedor hemos colocado los siguientes estilos:
    - `justify-content`, permite indicar la disposición de las cajas (o ítems) en el eje principal.
    - En el pantallazo se ven los diferentes valores que puede tomar el atributo `justify-content`.

### 16.3. Ejemplo con `flex-grow`, `flex-shrink` y `flex-basis`.

Copia y pega el siguiente código HTML en `exercise-16.3.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.16.3</title>

    <link rel="stylesheet" href="css/exercise-16.3-style.css">
</head>

<body>

    <main>
        <h1>Ejercicio 16.3</h1>

        <h2>Uso de flex-grow, flex-shrink y flex-basis</h2>

        <h2>flex-grow</h2>
        <div class="container grow">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>

        <h2>flex-shrink</h2>
        <div class="container shrink">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>

        <h2>flex-basis</h2>
        <div class="container basis">
            <div class="box">1</div>
            <div class="box">2</div>
            <div class="box">3</div>
        </div>
    </main>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-16.3-style.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

h1,
h2 {
  text-align: center;
  margin: 2rem auto;
}

.container {
  display: flex;
  width: 100%;
  background-color: #eeeeee;
  margin-bottom: 20px;
  gap: 1em;
}

.box {
  background-color: royalblue;
  color: white;
  padding: 20px 0;
  text-align: center;
  min-width: 0;
}

/* Repartir el espacio sobrante */
.grow .box {
  flex-basis: 0;
  flex-grow: 1;
}

.grow .box:nth-child(2) {
  flex-grow: 2;
}

/* Reducir tamaño cuando falta espacio */
.shrink {
  width: 300px;
}

.shrink .box {
  flex-basis: 150px;
  flex-shrink: 1;
}

.shrink .box:nth-child(2) {
  flex-shrink: 0;
}

/* Establecer tamaño inicial */
.basis .box {
  flex-grow: 0;
  flex-shrink: 1;
  flex-basis: 100px;
}

.basis .box:nth-child(2) {
  flex-basis: 200px;
}
```

El resultado es el siguiente:

![Resultado del ejercicio 16.3: flex-grow, flex-shrink y flex-basis](imagenes/pagina-56-01.png)

Ten en cuenta lo siguiente:

En las cajas (ítems flex) hemos colocado los siguientes estilos:

- `flex-grow`: indica cuánto puede crecer una caja cuando sobra espacio.
- `flex-shrink`: indica cuánto puede reducirse cuando falta espacio.
- `flex-basis`: establece el tamaño inicial de referencia de una caja antes de distribuir el espacio.

## 17. Ejemplo para diseño responsive con Flexbox y Media Queries.

Copia y pega el siguiente código HTML en `exercise-17.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS - Ej.17</title>

    <link rel="stylesheet" href="css/exercise-17-style.css">
</head>

<body>

    <main>
        <h1>Ejercicio 17</h1>

        <h2>Galería de Imágenes con Flexbox y Media Queries</h2>

        <div class="gallery">
            <img src="img/guguy.jpg" alt="Paisaje 1">
            <img src="img/guguy.jpg" alt="Paisaje 2">
            <img src="img/guguy.jpg" alt="Paisaje 3">
            <img src="img/guguy.jpg" alt="Paisaje 4">
            <img src="img/guguy.jpg" alt="Paisaje 5">
            <img src="img/guguy.jpg" alt="Paisaje 6">
            <img src="img/guguy.jpg" alt="Paisaje 7">
            <img src="img/guguy.jpg" alt="Paisaje 8">
            <img src="img/guguy.jpg" alt="Paisaje 9">
        </div>
    </main>

</body>

</html>
```

Crea ahora el siguiente fichero `css/exercise-17-style.css`:

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

h1,
h2 {
  text-align: center;
  margin: 2rem auto;
}

body {
  font-family: Arial, sans-serif;
  margin: 20px;
}

h1 {
  text-align: center;
}

/* Galería para pantallas grandes */
.gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  background-color: green;
  justify-content: space-evenly;
}

.gallery img {
  width: calc((100% - 20px) / 3);
  height: 200px;
  object-fit: cover;
}

/* Tablet: 2 columnas */
@media screen and (max-width: 992px) {
  .gallery img {
    width: calc((100% - 10px) / 2);
  }
}

/* Móvil: 1 columna */
@media screen and (max-width: 768px) {
  .gallery img {
    width: 100%;
  }
}
```

El resultado en el navegador es el siguiente: (Fíjate que he usado las herramientas del desarrollador, pulsando Ctrl + Shift + i ó F12, y luego pulsando las opciones para elegir el dispositivo que se muestran)

- Tamaño de móvil (hasta 768 px, incluido):

![Galería responsive en móvil](imagenes/pagina-58-01.png)

- Tamaño de tablet (más de 768 px y hasta 992 px):

![Galería responsive en tablet](imagenes/pagina-59-01.png)

- Tamaño de ordenador (más de 992 px):

![Galería responsive en ordenador](imagenes/pagina-59-02.png)
