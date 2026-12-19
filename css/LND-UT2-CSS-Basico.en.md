<p align="right">
  <a href="./LND-UT2-CSS-Basico.md" title="Español"><img src="../flags/es.svg" width="40" height="24" alt="Español"></a>
  <a href="./LND-UT2-CSS-Basico.en.md" title="English"><img src="../flags/gb.svg" width="40" height="24" alt="English"></a>
</p>

# Unit 2 — CSS Basics

*A hands-on guide to learning by doing*

## Contents

- [0. Getting started](#0-getting-started)
- [1. A minimal CSS example](#1-a-minimal-css-example)
- [2. Basic selectors](#2-basic-selectors)
- [3. The `class` and `id` attributes](#3-the-class-and-id-attributes)
    - [3.1. The `class` attribute](#31-the-class-attribute)
    - [3.2. The `id` attribute](#32-the-id-attribute)
- [4. CSS Box Model](#4-css-box-model)
    - [4.1. CSS Outline](#41-css-outline)
- [5. Colors](#5-colors)
- [6. Inline, internal and external CSS](#6-inline-internal-and-external-css)
- [7. Images.](#7-images)
    - [7.1. Background images](#71-background-images)
    - [7.2. Icons](#72-icons)
    - [7.3. Images in a div container with the CSS `object-fit` property](#73-images-in-a-div-container-with-the-css-object-fit-property)
- [8. Element `<div>` vs `<span>`](#8-element-div-vs-span)
- [9. Understanding block, inline and `inline-block` elements with `display`](#9-understanding-block-inline-and-inline-block-elements-with-display)
- [10. `display: none` vs `visibility:hidden`](#10-display-none-vs-visibilityhidden)
- [11. Working with fonts](#11-working-with-fonts)
    - [11.1. Generic font families](#111-generic-font-families)
    - [11.2. Serif vs sans-serif](#112-serif-vs-sans-serif)
    - [11.3. Using fallback fonts](#113-using-fallback-fonts)
    - [11.4. Web-safe examples for each generic family](#114-web-safe-examples-for-each-generic-family)
    - [11.5. Google Fonts](#115-google-fonts)
    - [11.6. Font pairing](#116-font-pairing)
- [12. Pseudo-classes](#12-pseudo-classes)
- [13. Pseudo-elements](#13-pseudo-elements)
- [14. CSS units of measurement](#14-css-units-of-measurement)
    - [14.1. Most used absolute units](#141-most-used-absolute-units)
    - [14.2. Most used relative units](#142-most-used-relative-units)
    - [14.3. An example using only px, em and rem](#143-an-example-using-only-px-em-and-rem)
    - [14.4. Common units — px, rem, em, %, vw, vh, vmin and vmax](#144-common-units--px-rem-em--vw-vh-vmin-and-vmax)
- [15. Media Queries](#15-media-queries)
    - [15.1. Responsive design](#151-responsive-design)
    - [15.2. A simple responsive layout with media queries](#152-a-simple-responsive-layout-with-media-queries)
    - [15.3. Mobile-first responsive web design](#153-mobile-first-responsive-web-design)
    - [15.4. Desktop-first responsive web design](#154-desktop-first-responsive-web-design)
- [16. Flexbox](#16-flexbox)
    - [16.1. Arranging boxes horizontally (row) or vertically (column)](#161-arranging-boxes-horizontally-row-or-vertically-column)
    - [16.2. Distributing boxes along the main axis](#162-distributing-boxes-along-the-main-axis)
    - [16.3. Example with `flex-grow`, `flex-shrink` and `flex-basis`.](#163-example-with-flex-grow-flex-shrink-and-flex-basis)
- [17. Responsive design with Flexbox and media queries](#17-responsive-design-with-flexbox-and-media-queries)

## 0. Getting started

- Clone the project: <https://github.com/tcrurav/LND-CSS-EXAMPLES.git>
- The comments in this project are in Spanish to help students follow the examples.
- Follow these style guidelines for class projects.
    - Write user-facing text in Spanish.
    - Use English for everything the development team works with, including
        - comments
        - identifier names (id)
        - class names (class)
        - file names for HTML, CSS, JavaScript, images, videos and other assets
        - In short, use English for everything except user-facing text.
    - JavaScript classes. (`PascalCase`)
    - Variables and JavaScript functions. (`camelCase`)
    - Use uppercase `SNAKE_CASE` for JavaScript constants. This classroom convention helps distinguish constants from variables.
    - Styles (id and class attributes). (`hyphen-case` or `kebab-case` in lowercase).
    - Use lowercase HTML tags.
    - Write HTML attributes in lowercase with no spaces around the equals sign.
    - Use **Format Document** in Visual Studio Code and set indentation to four spaces.
    - Use lowercase `hyphen-case` or `kebab-case` for file names.

## 1. A minimal CSS example

Open a folder called `basic-css-exercise` in Visual Studio Code.

**Very important** — Keep all the files for each project in one folder. Open the whole folder in Visual Studio Code instead of opening individual files.

Create an `index.html` file and type “html” until you see the HTML5 template option.

![Selection of html: 5 in Emmet of Visual Studio Code](imagenes/pagina-04-01.png)

You'll get a code that you need to modify until it matches the following:

![Initial code of index.html](imagenes/pagina-04-02.png)

Code of `index.html` before linking styles:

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

Type “link” and select the highlighted option.

![Link selection: css in Emmet](imagenes/pagina-04-03.png)

The result is the following line where the relative path of a file has been modified to be `css/style.css`:

![HTML code with link to file css / style.css](imagenes/pagina-05-01.png)

Within element `<head>`, after the title, add:

```html
<link rel="stylesheet" href="css/style.css">
```

Ctrl-click the file name to open the following dialog.

![Visual Studio Code Create File dialog box](imagenes/pagina-05-02.png)

Click **Create File** to create `css/style.css`, then add the following styles.

![CSS styles of the first example](imagenes/pagina-05-03.png)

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

The result is your first HTML document with styles in the browser:

![First HTML document with styles in the browser](imagenes/pagina-06-01.png)

Notice the following details in the screenshot above.

- `background-color`, indicates the background color of the body element.
- color, indicates the color of the text in the elements h1 and p.
- `text-align`, is used to focus the text of the h1 element.
- `font-size`, is used to indicate the size of the element.

Take a close look at the syntax.

![Sintaxis of a CSS rule: selector, statement, property and value](imagenes/pagina-06-02.png)

A CSS rule consists of a selector and one or more statements. Each statement includes a property and a value.

```css
h1 {
    text-align: center;
}
```

In this example, `h1` is the selector, `text-align` the property and `center` the value.

> **Observe and experiment**
> Try to change the above values in your styles. Add new elements and change the colors of those elements.

## 2. Basic selectors

Copy and paste the following HTML code in `exercise-01.html`:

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

Now create the following `css/exercise-01-style.css` file:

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

> **Take a closer look**
> Comments in CSS (`/* ... */`) are different from those in HTML (`<!-- ... -->`).

The result in your browser is as follows:

![Result of exercise 1: basic selectors](imagenes/pagina-07-01.png)

It is important that you understand the following selectors:

- `Universal selector`, which selects all the elements on the page.
- `Grouping selector`, which selects all the elements that appear in the selector separated by commas.
- `Type selector`, which selects all elements of a type. In the example all elements `<p>` on the page.

**IMPORTANT:** If an element is affected by several rules for the same property, the cascade determines which one has priority. If they have equal importance, origin and specificity, the last applicable declaration prevails. In any case, we will see this aspect in detail later.

**IMPORTANT:** The universal selector is usually used to normalize, i.e. remove default styles from the browsers, so that your page looks the same on all browsers.

## 3. The `class` and `id` attributes

### 3.1. The `class` attribute

Copy and paste the following HTML code in `exercise-02.html`:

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

Now create the following `css/exercise-02-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 2: class selectors](imagenes/pagina-09-01.png)

Take into account the following:

- `Class selector “.”` applies the same style to all elements of that class. See that in this case the .first-group and .second-group selectors
- The `font-weight` attribute applies the weight to apply. In this example: bold, which is bold.
- The `font-style` attribute applies the Italic style or italic in this example.

### 3.2. The `id` attribute

Copy and paste the following HTML code in `exercise-03.html`:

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

Now create the following `css/exercise-03-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 3: selector per id](imagenes/pagina-10-01.png)

Take into account the following:

- `ID selector “#”` applies the style to a single element in the HTML document.

**IMPORTANT:** There cannot be two HTML elements with the same value in the id attribute in the same HTML document.

He thinks that so far we have seen the following selectors:

| Sensor | Example | Description |
| --- | --- | --- |
| `#id` | `#audi { color: green; }` | Select the element with the attribute `id="audi"`. |
| `.class` | `.first-group { color: green; }` | Select the elements with the attribute `class="first-group"`. |
| `*` | `* { color: green; }` | Select all the elements. |
| Element | `p { color: green; }` | Select all `<p>` elements. |
| Element1, element2, etc. | `p, h1 { color: green; }` | Select all elements `<p>` and `<h1>`. |

## 4. CSS Box Model

Each item in HTML and CSS follows the following Box Model:

![Diagram of the box model: margin, border, pating and content](imagenes/pagina-11-01.png)

In the browser, depending on what it is, you can see for the item that you select your box model with its values. For example:

![Model box in development tools](imagenes/pagina-11-02.png)

Copy and paste the following HTML code in `exercise-04.html`:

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

Now create the following `css/exercise-04-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 4: box model](imagenes/pagina-13-01.png)

By pressing F12 in the browser and selecting the paragraph you can see the box model in action with the values of our CSS file: (See the values of margin, border, pating and content ")

![Inspection of the box model with its measurements](imagenes/pagina-13-02.png)

It is important that you look at the comments in the code. I tell you some interesting aspects below:

Instead of writing:

```css
margin-top: 33px;
margin-right: 34px;
margin-bottom: 35px;
margin-left: 36px;
```

You could write the following shortcut, where the values are written in a time sense starting from above:

```css
margin: 33px 34px 35px 36px;
```

If the values are equal 2 to 2, that is, up and down the same, and right and left the same, you could write:

```css
margin: 30px 40px;
```

If the left and right values were the same, the above value could be written, then left and right, and finally below:

```css
margin: 30px 40px 50px;
```

Another important aspect is that we have used:

```css
box-sizing: border-box;
```

With respect to `box-sizing`:

- The default behavior is `content-box`.
- `content-box`, makes the width and height of the elements only include the content, not the paving or the edge.
- `border-box`, makes the width and height of the elements include the content, padding and edge.

**Important** — Applying `border-box` with the universal selector makes it easier to change borders and padding without affecting the layout.

### 4.1. CSS Outline

Copy and paste the following HTML code in `exercise-04.1.html`:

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

Now create the following `css/exercise-04.1-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 4.1: outline](imagenes/pagina-15-01.png)

If you press Ctrl + Shift + i or alternatively press F12, then you will show:

![Overline inspection in development tools](imagenes/pagina-15-02.png)

Notes the following:

- The example's outline is that of brown strokes which is shown to overlap the title `<h1>`.
    - `outline-color`, indicates the color that in this case is brown (brown).
    - `outline-style`, which in this case is a dashed.
    - `outline-width`, which is the width of the outline.
    - `outline-offset`, is what is separated from the edge and therefore superimposed to the element `<h1>`, because also the outline does not really belong to the element. It could be even negative in which case it would be within the element.
- An outline differs from a border in the following ways.
    - It is out of the dimensions of the element. Note that if we use `box-sizing`: `border-box` the border and pating are part of the width and height of the element.
    - It can be superimposed on other elements as in this case it has been exceeded to element `<h1>`.

## 5. Colors

Copy and paste the following HTML code in `exercise-05.html`:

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

Now create the following `css/exercise-05-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 5: colors](imagenes/pagina-17-01.png)

**IMPORTANT:** Look at the comments to understand how colors work.

Interactively test the HSL, RGB and HEX colors here:

- `HSL`: <https://www.w3schools.com/css/css_colors_hsl.asp>
- `RGB`: <https://www.w3schools.com/css/css_colors_rgb.asp>
- `HEX`: <https://www.w3schools.com/css/css_colors_hex.asp>

## 6. Inline, internal and external CSS

Copy and paste the following HTML code in `exercise-06.html`:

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

Now create the following `css/exercise-06-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 6: table with styles](imagenes/pagina-19-01.png)

The styles can be:

- `Inline`, they go into the style attribute of an element. They are used, for example, in the `<tr>` element within the `<tfoot>` element.
- `Internal`, go within element `<style>` within element `<head>`. Look at the example.
- `External`, go in an external file, with .cs.extension. They are associated with the `<link>` element in the HTML file. See the example.

**IMPORTANT:** External styles should be used whenever possible. Inline styles should only be used in a very timely manner.

In this example there are also many interesting aspects:

- There is a `pseudoclase`: The selector applies to all `<tr>` elements that occupy a par position (even in English).

```html
<style>
    tr:nth-child(even) {
        background-color: lightblue;
    }
</style>
```

- `border-bottom-width`, is used to indicate that the width of the bottom edge of a row of a table is 0, that is, it does not show:

```html
<tr style="border-bottom-width: 0">
```

- `border-collapse`, it has default value to separate, which would make a table with borders go out like this:

![Table with separate borders](imagenes/pagina-20-01.png)

In this drawing every `<td>` or `<th>`, following the model of boxes, it has its own edge and therefore a edge appears for each cell of the table, that is for every `<td>` or `<th>`.

If you want all those spaces to disappear you can use the `border-collapse` property as we have used in our example:

![Table with collapsed borders](imagenes/pagina-20-02.png)

## 7. Images.

### 7.1. Background images

Copy and paste the following HTML code in `exercise-07.1.html`:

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

Now create the following `css/exercise-07.1-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 7.1: background image](imagenes/pagina-21-01.png)

Here are many interesting things to analyze:

- `<div>`, is an element that serves to structure a set of elements by grouping them for example.
- In this case we have placed an image as a background of an element `<div>`. For this we have used the attribute `background-image`.
- `background-repeat`, indicate what to do when there is plenty of space. We have used the non-repeat value so that the image is not repeated in case there is space to show it repeated.
- `background-size`: contain, makes the image fit to be able to be displayed in an entire way in the available space.
- `height: 100vh`, indicates, in this example, that it is used for the `<div>` 100% of the visible high, that is, of the view port height (vh). The view port is the part of the browser that is visible.
- `width: 100vw`, indicates, in this example, that it is used for the `<div>` 100% of the visible width, that is, of the view port width (vw). The view port is the part of the browser that is visible.

We've seen it before, but see:

- We are using the `selector universal “*”` to normalize, i.e. to remove the default values that each browser has by default.

> **Observe and experiment**
> Remove the universal selector from the CSS file in this example using the Firefox browser. See the styles that the Mozilla Firefox uses by default?

### 7.2. Icons

Copy and paste the following HTML code in `exercise-07.2.html`:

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

Now create the following `css/exercise-07.2-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 7.2: rocket icon](imagenes/pagina-23-01.png)

There are many ways to add icons to your website. Some interesting examples for this are:

- `Font Awesome`: <https://fontawesome.com/search>
- `Bootstrap`: <https://icons.getbootstrap.com/>
- `Google icons`: <https://fonts.google.com/icons>

In this exercise you are using Google icons.

Try adding a new icon. To do this, go to the Google icons page and find an icon about what you want. I show here how I found the example rocket icon.

Watch how I copied the two codes on the right that I then placed respectively in the `<head>` of my HTML and in my CSS:

![CSS and HTML code to incorporate Google icon](imagenes/pagina-24-01.png)

If you do a little scroll you get to where it is shown below to copy the icon code to place in the HTML file:

![Rocket icon code _ launch](imagenes/pagina-24-02.png)

Here are many interesting things to analyze:

- `<link>`, is the element that downloads the Internet icon. It is very important to always place your styles within the `<head>` element. If you put it for example at the end of the file before the body's closure, then you will have the FOUC effect.

FOUC (Flash of Unstyled Content) effect: The browser reads the HTML file from top to bottom. If the styles are at the end, the browser will first paint the page without any design (pure flat and ugly text) and, a moment later, when loading the CSS, it will be redesigned at a stroke. This generates a very annoying visual blink for the user.

- `<link>`, it is also very important that you place your personal styles always after those you value. So your styles will have priority over those of the bookstores that you import when the rules have the same importance and specificity.
- `<div>`, is a block element that allows other elements to be grouped.
- `<span>`, is an inline element that allows to group within other inline elements.

> **Take a closer look**
> Watch how I have been able to give styles to the Google icon of the rocket. Try to change the color and size. Did you get it?

### 7.3. Images in a div container with the CSS `object-fit` property

Copy and paste the following HTML code in `exercise-07.3.html`:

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

Now create the following `css/exercise-07.3-style.css` file:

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

The result in the browser is next depending on whether you use cover or contain

**`object-fit: cover`**

![Result using object-fit: cover](imagenes/pagina-26-01.png)

**`object-fit: contain`**

![Result using object-fit: contain](imagenes/pagina-26-02.png)

> **Take a closer look**
> The most interesting thing about this exercise is that you try to resize the page with the two values. In this way you will end up understanding that covering makes the image cover your container at the cost of cutting the parts that do not fit in the container, while contain makes the container contain the entire image at the cost of leaving empty spaces.

## 8. Element `<div>` vs `<span>`

This section is simply to review that:

- `<div>` is a block element that is used to contain other block and inline elements.
- `<span>` is an inline element that serves to contain other inline elements.

We've seen this before in this tutorial.

## 9. Understanding block, inline and `inline-block` elements with `display`

Copy and paste the following HTML code in `exercise-09.html`:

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

Now create the following `css/exercise-09-style.css` file:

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

The result in the browser is as follows:

![Inline, inline-block and block comparison](imagenes/pagina-28-01.png)

Note that:

- **Inline elements** start on the current line and take up only the space they need. For ordinary inline text, width, height, `margin-top` and `margin-bottom` do not affect the layout.
- **Block elements** start on a new line and normally stretch across the available width. You can set width, height, `margin-top` and `margin-bottom`. Flexbox can change this behaviour, as we will see later.
- **Inline-block elements** sit alongside other inline content and accept width, height, `margin-top` and `margin-bottom`.

## 10. `display: none` vs `visibility:hidden`

Copy and paste the following HTML code in `exercise-10.html`:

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

Now create the following `css/exercise-10-style.css` file:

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

The result in the browser is as follows:

![Display comparison: none and visibility: hydrogen](imagenes/pagina-30-01.png)

Note that:

- `display: none`, hide an element and there is no space left.
- `display: block`, shows an element to be shown as a block element.
- `visibility: hidden`, hide an element and keep the space it occupies.
- `visibility: visible`, show an element.

**IMPORTANT:** `display: none` hides an element without leaving the space it occupies, while `visibility: hidden` hides an element but the space it occupies is still there.

## 11. Working with fonts

### 11.1. Generic font families

We will look at five traditional generic font families in CSS.

- **Serif** fonts have small strokes at the ends of letters.
- **Sans-serif** fonts have clean lines without these strokes.
- **Monospace** fonts give every character the same width.
- **Cursive** fonts imitate handwriting.
- **Fantasy** fonts use decorative, imaginative letter shapes.

### 11.2. Serif vs sans-serif

Times New Roman is a serif font. Notice the small strokes at the ends of its letters. Sans-serif fonts such as Arial lack these strokes.

![Difference between serif and sans-serif](imagenes/pagina-31-01.png)

### 11.3. Using fallback fonts

Copy and paste the following HTML code in `exercise-11.3.html`:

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

Now create the following `css/exercise-11.3-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 11.3: families of fonts](imagenes/pagina-32-01.png)

**Important** — List at least three fonts, from the most specific to the most generic, so the browser has alternatives if a font is unavailable.

### 11.4. Web-safe examples for each generic family

Try to use fonts that are Web Safe Fonts, that is, fonts widely available on different systems and devices.

No font is available on every device. Always include fallbacks in the `font-family` property.

![Visual examples of the five generic font families](imagenes/pagina-33-01.png)

| Family | Examples of fonts |
| --- | --- |
| `Serif` | Times New Roman, Georgia, Garamond |
| `Sans-serif` | Arial, Helvetica, Verdana |
| `Monospace` | Courier New, Consolos, Monaco |
| `Cursive` | Brush Script MT, Comic Sans MS, Lucida Handwriting |
| `Fantasy` | Impact, Papyrus, Copperplate |

### 11.5. Google Fonts

Google fonts are very interesting. You can download them directly from the screen capture link using your fonts search engine:

![Google Fonts Seeker](imagenes/pagina-34-01.png)

Access [Google Fonts](https://fonts.google.com/).

### 11.6. Font pairing

Pairing fonts is a bit like choosing a shirt and trousers for a party. Each piece should complement the other.

Most websites use two main fonts to keep the design consistent.

Many websites can help you pair fonts. Here is one example.

<https://www.monotype.com/es/font-pairing>

## 12. Pseudo-classes

A pseudo CSS class defines a style for a special state of an element.

- Pseudo interactive classes, apply styles as the user interacts:
    - `:hover` - When the mouse cursor is placed on an element.
    - `:focus` - When an element receives the focus.
    - `:active` - When an element is being activated (for example, while the mouse button is being pressed).
    - `:link` - Links that have not yet been visited.
    - `:visited` - Links that have already been visited.
- Pseudo structural classes, which select elements according to their position in the document tree:
    - `:first-child` selects an element that is the first child of its parent.
    - `:last-child` selects an element that is the last child of its parent.
    - `:nth-child(n)` - Select an element according to its position (n) among the children of its parent element.

Copy and paste the following HTML code in `exercise-12.html`:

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

Now create the following `css/exercise-12-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 12: pseudoclases](imagenes/pagina-36-01.png)

## 13. Pseudo-elements

A pseudo CSS element defines a style for a part of an element.

- Pseudo text elements, allow to apply styles to specific parts of the content of a text:
    - `::first-line` - Apply styles to the first line of a text.
    - `::first-letter` - Apply styles to the first letter of a text
- Pseudo elements of content, allow to insert or apply styles to generated content or to specific parts of an element:
    - `::before` - Insert content before the content of an element.
    - `::after` - Insert content after the content of an element.
    - `::marker` - Apply styles to the markers of the elements of a list (cartoons or numbers).
    - `::selection` - Apply styles to the text selected by the user.
    - `::backdrop` - Apply styles to the background that appears behind certain elements, such as the modal dialogue tables

Copy and paste the following HTML code in `exercise-13.html`:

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

Now create the following `css/exercise-13-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 13: pseudoelements](imagenes/pagina-38-01.png)

## 14. CSS units of measurement

CSS units are used to define the length and size of various properties.

Several CSS properties accept length values, such as `font-size`, width, margin, pating, border, etc.

CSS has two types of units:

- CSS `Unidades absolutas`
    - The absolute units are fixed, and the length expressed in any of them will be exactly the specified size.
    - The absolute units do not automatically fit the size of the screen. For the adaptable web design it is appropriate to combine them with relative units. They are especially useful for precise measurements and for printing styles.
    - The most used absolute unit is px (pixels).
- CSS `Unidades relativas`:
    - Relative units specify a length in relation to another length property (such as the parent element, the root element or the visible area of the page in the browser, also called viewport).
    - Relative length units are better adapted to different screen sizes, making them ideal for adaptable web design (responsive design).
    - The two most used relative units are em and rem.

### 14.1. Most used absolute units

| Unit | Name | Description |
| --- | --- | --- |
| `px` | `Pixels` | The most used absolute unit for screens (1px = 1 / 96 inch). |
| `cm` | `Centimetres` | It is mainly used in printing style sheets. |
| `mm` | `Millimetres` | It is mainly used in printing style sheets. |
| `in` | `Inches` | It is used mainly in printing (1in = 96px = 2,54cm). |
| `pt` | `Points` | Typographic unit (1pt = 1 / 72 inch). |
| `pc` | `Picas` | Unit used in printing (1pc = 12pt). |

### 14.2. Most used relative units

| Unit | Description |
| --- | --- |
| `em` | Relative to the font size of the element; on property `font-size`, to the font size of the parent element. |
| `rem` | relative to the font size of the HTML root element. |
| `vw` | Relative to 1% of the width of the viewport. 100vw = full width of the viewport. |
| `vh` | Relative to 1% of the height of the viewport. 100vh = full height of the viewport. |
| `vmin` | Concerning 1% of the smallest dimension of the viewport. |
| `vmax` | Concerning 1% of the largest dimension of the viewport. |
| `%` | Concerning a reference value that depends on the property (often the size of the container). |
| `fr` | Fractional unit of CSS Grid. 1fr is equivalent to a part of the available space. |
| `ch` | Based on the width of the “0” character in the current font. |

**Note:** The viewport is the visible area of a website within the browser window.

### 14.3. An example using only px, em and rem

Copy and paste the following HTML code in `exercise-14.html`:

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

Now create the following `css/exercise-14-style.css` file:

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

The result in the browser is as follows:

![Result of exercise 14: measures px, em and rem](imagenes/pagina-42-01.png)

How does this work?

- 20px, it's an absolute measure and it's 20px yes or yes wherever it is.
- 1.5em = 20px * 1.5 = 30px, because the unit em is calculated in this case as 1.5 times the `font-size` of the parent element.
- 1.5rem = 16px * 1.5 = 24px, because the rem unit is calculated in this case as 1.5 times the `font-size` of the html element.

**IMPORTANT:** Please note that the text also has to be taken into account the `line-height`, the normal value of which is usually 1.2.

Other aspects to be highlighted in this example:

- `border-radius` rounds the corners. Can you spot it in the example?
- `min-width`: the element can be wider, but not narrower.
- `max-width`: the element can never be wider, but narrower.
- `flex`, `gap` and `flex-wrap`: We see it in next sections in detail. For the moment, you think, by looking at the drawing, in a way of placing the elements in a dimension where there is a lilac container, `<div class="container">`, some orange boxes, `<div class="box">`, and the space between the boxes is the gap (Spanish space).

![Frex container with boxes](imagenes/pagina-42-02.png)

### 14.4. Common units — px, rem, em, %, vw, vh, vmin and vmax

Easy to remember rule for the use of the most common measures:

- `px` → Precision.
- `rem` → General sizes.
- `em` → Depends on the text. To grow or decrease well.
- `%` → Depends on the container.
- `vw` and `vh` → Wide and high window.
- `vmin` and `vmax` → Minor and larger window size.

The following table shows it in more detail:

| Unit | When to use it " | Examples of use |
| --- | --- | --- |
| `px` | For precise measures. | Bordes, rounded corners. |
| `rem` | For general page sizes. | Texts, margins, padding, separations. |
| `em` | For measures that depend on the size of the text. | Paying buttons, icons. |
| `%` | For container-related sizes. | Width of boxes, images. |
| `vw` | For sizes relative to window width. | Sections that occupy the whole width. |
| `vh` | For sizes relative to the height of the window. | Sections that occupy all the height. |
| `vmin` | For sizes relative to the smallest dimension of the window. | Elements to be adapted to vertical and horizontal screens. |
| `vmax` | For sizes relative to the largest dimension of the window. | Elements to be highlighted on large screens. |

## 15. Media Queries

### 15.1. Responsive design

Responsive (or adaptable) web design is a web design technique that allows a page to automatically adapt to different screen sizes and devices, such as mobile, tablet and computer, to provide correct viewing and good user experience.

To achieve this, CSS techniques such as Media Queries, relative units and flexible designs are used.

**IMPORTANT:** It is called a responsive web mobile first design and consists of first designing the page for small (mobile) screens and then gradually adapting it to larger screens, such as tablets and computers.

### 15.2. A simple responsive layout with media queries

Copy and paste the following HTML code in `exercise-15.html`:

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

Now create the following `css/exercise-15-style.css` file:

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

The result in the browser is as follows: (See that I have used the developer tools, by pressing Ctrl + Shift + i or F12, and then by pressing the options to choose the device shown)

- Mobile size (less than 768 px):

![Mobile view](imagenes/pagina-46-01.png)

- Tablet size (from 768 px and less than 992 px):

![Tablet view](imagenes/pagina-46-02.png)

- Computer size (from 992 px):

![Computer view](imagenes/pagina-46-03.png)

### 15.3. Mobile-first responsive web design

Watch the mechanics here where I have collapsed the elements:

![Mobile first outline: base styles, tablet styles and computer styles](imagenes/pagina-47-01.png)

The styles are applied in order:

- Mobile (less than 768 px): basic styles of the file principle.
- Tablet (from 768 px and less than 992 px): mobile styles and tablet rules.
- Computer (from 992 px): mobile, tablet and computer styles.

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

### 15.4. Desktop-first responsive web design

Look at the mechanics here where I have collapsed the elements. See that it is just the opposite of what we saw for the mobile first, that is, we start with the Desktop screen size, and we are adding the styles first for the tablets, and then for the mobile.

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

Flexbox is a CSS design model that allows to organize elements horizontally or vertically within a container, flexible and adaptable to different screen sizes.

In Flexbox there is always a container that has boxes inside.

![Flexbox Container with three boxes](imagenes/pagina-48-01.png)

Flexbox is used for a single-dimensional design that can be with rows or columns.

![Flexbox in rows and columns](imagenes/pagina-49-01.png)

In flexbox there is always a main axis and a secondary axis.

![Flexbox main and cross-axis](imagenes/pagina-49-02.png)

In the previous drawing the main axis is the horizontal and the secondary axis is the vertical. But we could also work backwards with the vertical as the main and the horizontal as the secondary.

### 16.1. Arranging boxes horizontally (row) or vertically (column)

Copy and paste the following HTML code in `exercise-16.1.html`:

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

Now create the following `css/exercise-16.1-style.css` file:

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

The result is as follows:

![Result of exercise 16.1: row and column](imagenes/pagina-51-01.png)

Take into account the following:

- In the container we have placed the following styles:
    - `display: flex`, which indicates we're using flex.
    - `gap`, which is the space between boxes, only between boxes and not between boxes and container.
    - `flex-direction`, indicating whether the boxes are distributed horizontally (row) or vertically (column)

### 16.2. Distributing boxes along the main axis

Copy and paste the following HTML code in `exercise-16.2.html`:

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

Now create the following `css/exercise-16.2-style.css` file:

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

The result is as follows:

![Result of exercise 16.2: Justify-content values](imagenes/pagina-54-01.png)

Take into account the following:

- In the container we have placed the following styles:
    - `justify-content`, allows to indicate the layout of the boxes (or items) on the main axis.
    - The screenshot shows the possible values of `justify-content`.

### 16.3. Example with `flex-grow`, `flex-shrink` and `flex-basis`.

Copy and paste the following HTML code in `exercise-16.3.html`:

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

Now create the following `css/exercise-16.3-style.css` file:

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

The result is as follows:

![Result of exercise 16.3: flex-grow, flex-shrink and flex-basis](imagenes/pagina-56-01.png)

Take into account the following:

In the boxes (items flex) we have placed the following styles:

- `flex-grow`: indicates how much a box can grow when space is left.
- `flex-shrink`: indicates how much can be reduced when space is missing.
- `flex-basis`: sets the initial reference size of a box before distributing the space.

## 17. Responsive design with Flexbox and media queries

Copy and paste the following HTML code in `exercise-17.html`:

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

Now create the following `css/exercise-17-style.css` file:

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

The result in the browser is as follows: (See that I have used the developer tools, by pressing Ctrl + Shift + i or F12, and then by pressing the options to choose the device shown)

- Mobile size (up to 768 px included):

![Responsive mobile gallery](imagenes/pagina-58-01.png)

- Tablet size (more than 768 px and up to 992 px):

![Responsive gallery on tablet](imagenes/pagina-59-01.png)

- Computer size (more than 992 px):

![Responsive Gallery on Computer](imagenes/pagina-59-02.png)
