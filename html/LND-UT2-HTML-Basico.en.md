<p align="right">
  <a href="./LND-UT2-HTML-Basico.md" title="Español"><img src="../flags/es.svg" width="40" height="24" alt="Español"></a>
  <a href="./LND-UT2-HTML-Basico.en.md" title="English"><img src="../flags/gb.svg" width="40" height="24" alt="English"></a>
</p>

# Unit 2 — HTML Basics

*A hands-on guide to learning by doing*

## Contents

- [0. Getting started](#0-getting-started)
    - [0.1. W3C Offline HTML Validator](#01-w3c-offline-html-validator)
- [1. A minimal HTML document](#1-a-minimal-html-document)
- [2. Structure of an HTML document](#2-structure-of-an-html-document)
- [3. HTML headings](#3-html-headings)
- [4. `<p>`, `<hr>`, `<pre>` and `<br>`](#4-p-hr-pre-and-br)
    - [4.1. Empty elements in HTML5.](#41-empty-elements-in-html5)
- [5. The elements for formatting `<b>`, `<strong>`, `<i>`, `<em>`, `<mark>`, `<small>`, `<del>`, `<ins>`, `<sub>` and `<sup>`.](#5-the-elements-for-formatting-b-strong-i-em-mark-small-del-ins-sub-and-sup)
    - [5.1. Presentational and semantic elements](#51-presentational-and-semantic-elements)
    - [5.2. Inline and block elements](#52-inline-and-block-elements)
- [6. Citation and reference elements: `<blockquote>`, `<q>`, `<abbr>`, `<address>`, `<cite>`, and `<bdo>`.](#6-citation-and-reference-elements-blockquote-q-abbr-address-cite-and-bdo)
- [7. Comments in HTML.](#7-comments-in-html)
- [8. Hyperlinks.](#8-hyperlinks)
    - [8.1. Websites and web pages](#81-websites-and-web-pages)
- [9. Images.](#9-images)
    - [9.1. Relative and absolute paths](#91-relative-and-absolute-paths)
- [10. Favicon.](#10-favicon)
- [11. Tables in HTML.](#11-tables-in-html)
- [12. Lists in HTML.](#12-lists-in-html)
- [13. Block and inline elements in HTML](#13-block-and-inline-elements-in-html)
    - [13.1. How block and inline elements differ](#131-how-block-and-inline-elements-differ)
    - [13.2. List of inline and block elements](#132-list-of-inline-and-block-elements)
        - [13.2.1. Block-level elements](#1321-block-level-elements)
        - [13.2.2. Inline elements](#1322-inline-elements)
    - [13.3. Nesting inline and block elements](#133-nesting-inline-and-block-elements)
        - [13.3.1. The general rule for block containers](#1331-the-general-rule-for-block-containers)
        - [13.3.2. Strict blocks (contain only inline elements)](#1332-strict-blocks-contain-only-inline-elements)
        - [13.3.3. The Special Exception: The link (`<a>`)](#1333-the-special-exception-the-link-a)
        - [13.3.4. List and table containers with strict nesting rules](#1334-list-and-table-containers-with-strict-nesting-rules)
        - [13.3.5. Inline elements (contain only inline elements)](#1335-inline-elements-contain-only-inline-elements)
        - [13.3.6. Quick compatibility summary](#1336-quick-compatibility-summary)
- [14. The Head element.](#14-the-head-element)
- [15. Semantic elements for the layout.](#15-semantic-elements-for-the-layout)
    - [15.1. Main elements of structure](#151-main-elements-of-structure)
    - [15.2. Why use them?](#152-why-use-them)
- [16. HTML Style Guide.](#16-html-style-guide)
- [17. Entities, symbols and HTML emojis.](#17-entities-symbols-and-html-emojis)
- [18. iframes in HTML](#18-iframes-in-html)
- [References](#references)

## 0. Getting started

- Download and install Visual Studio Code.
- Download and install Git.
- Clone the following draft examples: <https://github.com/tcrurav/LND-HTML-EXAMPLES.git>.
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
    - All files must be formatted (use Visual Studio Code Format Document option) with tabulations to 4 spaces.
    - Use lowercase `hyphen-case` or `kebab-case` for file names.

### 0.1. W3C Offline HTML Validator

Install the extension (or plugin in) called "W3C Offline HTML Validator" to validate your HTML documents.

![Installation of W3C Offline HTML Validator extension in Visual Studio Code](imagenes/pagina-04-01.png)

Check as long as you have an HTML document that on the bottom left your document has no errors and therefore passes the W3C.

![Validator status bar without errors](imagenes/pagina-04-02.png)

When there are mistakes you would see something like this:

![Validator status bar with errors](imagenes/pagina-04-03.png)

The World Wide Web Consortium (W3C) is the main international organization that develops open standards to ensure the growth and interoperability of the Web.

The W3C website is <https://www.w3.org/>.

You should always create HTML documents that meet W3C.

## 1. A minimal HTML document

In Visual Studio Code, it opens a basic-html-exercise folder.

**Very important** — Keep all the files for each project in one folder. Open the whole folder in Visual Studio Code instead of opening individual files.

Create an `index.html` file and type “html” until you see the HTML5 template option.

![Selection of html: 5 in Emmet of Visual Studio Code](imagenes/pagina-05-01.png)

You'll get a code that you need to modify until it matches the following:

![Code of index.html of the first exercise](imagenes/pagina-05-02.png)

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.1</title>
</head>
<body>
    <h1>Ejercicio 1</h1>
</body>
</html>
```

Before you continue to make sure that you have installed the extension "Live Server":

![Installation of the Live Server extension](imagenes/pagina-05-03.png)

Here is the result of the `index.html` page you just created. To do this, right-click on the `index.html` file and select "Open with Live Server":

![context menu Open with Live Server](imagenes/pagina-05-04.png)

The result is your first HTML document in the browser:

![First HTML document in the browser: tab title and header](imagenes/pagina-06-01.png)

Notice the following details in the screenshot above.

- "Axis 1" is the tag `<title>` that you wrote in the HTML code.
- ) Exercise 1) is the content of the tag `<h1>` you wrote in the HTML code.

> **Observe and experiment**
> Try to change the above values of `<title>` and `<h1>` to see the changes that occur on your page `index.html`.

## 2. Structure of an HTML document

It is important that you understand the structure of an HTML document. It always contains the following parts:

- The `<!DOCTYPE html>` statement indicates that this is an HTML5 document.
- The `<html>` element is the root element of the document. This element encompasses everything.
- The element `<head>`. It is the part that contains metadata, such as the title of the page, that does not really appear in the web browser, except in the tab that is not really in the content of the page.
- The `<body>` element. It is the part that will appear in the web browser.

![HTML structure: head and body highlighted in Visual Studio Code](imagenes/pagina-07-01.png)

## 3. HTML headings

The headers are defined from `<h1>` to `<h6>`:

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.1</title>
</head>

<body>
    <h1>Cabecera 1</h1>
    <h2>Cabecera 2</h2>
    <h3>Cabecera 3</h3>
    <h4>Cabecera 4</h4>
    <h5>Cabecera 5</h5>
    <h6>Cabecera 6</h6>
</body>

</html>
```

By right-click on `example-01.html` and then click on "Open with Live Server" the browser opens and shows the following:

![The result of the example of the six levels of headers](imagenes/pagina-07-02.png)

The headers can be used for the following:

- `<h1>` - Title of the page.
- `<h2>` - Title of sections.
- `<h3>` - Subsection titles.

**IMPORTANT:** As good practice, use a single `<h1>` for the main title of each page.

## 4. `<p>`, `<hr>`, `<pre>` and `<br>`

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.2</title>
</head>

<body>
    <p>Don Quijote de la Mancha es la obra cumbre de Miguel de Cervantes
       y una pieza fundamental de la literatura universal. A través de la
       parodia de las novelas de caballerías, narra las desaventuras de un
       hidalgo que pierde la cordura y recorre el mundo defendiendo el
       idealismo frente a la dura realidad.
    </p>

    <hr>

    <pre> Don Quijote de la Mancha es la obra cumbre de Miguel de Cervantes
       y una pieza fundamental de la literatura universal. A través de la
       parodia de las novelas de caballerías, narra las desaventuras de un
       hidalgo que pierde la cordura y recorre el mundo defendiendo el
       idealismo frente a la dura realidad.
    </pre>

    <p>Esto es otro párrafo<br> con un salto de línea.</p>
</body>

</html>
```

By right-click on `example-02.html` and then click on "Open with Live Server" the browser opens and shows the following:

![The result of the paragraphs, the horizontal line, the preformatted text and the line jump](imagenes/pagina-09-01.png)

Notes the following:

- The `<p>` element serves to show a paragraph. It does not take into account the line jumps in the code. It creates a paragraph.
- The element `<hr>` represents a thematic separation and is usually shown as a horizontal line.
- The `<pre>` element places the text while respecting the line leaps in the code.
- The `<br>` element creates a line jump.

### 4.1. Empty elements in HTML5.

> **Observe and experiment**
> Elements `<hr>` and `<br>` are empty elements: they do not contain other elements and do not need closure tag. In HTML5 they are normally written `<hr>` and `<br>`; the final bar of `<hr/>` and `<br/>` is also supported, although it is not necessary.

## 5. The elements for formatting `<b>`, `<strong>`, `<i>`, `<em>`, `<mark>`, `<small>`, `<del>`, `<ins>`, `<sub>` and `<sup>`.

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.3</title>
</head>

<body>

    <h1>Ejemplos de etiquetas HTML para formatear texto</h1>

    <h2>Negrita vs Importante</h2>
    <b>Esto es un texto en negrita.</b>
    <strong>Esto es un texto importante.</strong>

    <h2>Cursiva vs Resaltado</h2>
    <i>Esto es un texto en cursiva.</i>
    <em>Esto es un texto en resaltado.</em>

    <h2>Otros formatos de texto</h2>

    <mark>Esto es un texto marcado.</mark>
    <small>Esto es un texto con tamaño pequeño.</small>

    <del>Esto es un texto borrado.</del>
    <ins>Esto es un texto insertado.</ins>

    <sub>Esto es un texto en subíndice.</sub>
    <sup>Esto es un texto en superíndice.</sup>

</body>

</html>
```

By right-click on `example-03.html` and then click on "Open with Live Server" the browser opens and shows the following:

![The result of the example of tags to format the text](imagenes/pagina-11-01.png)

### 5.1. Presentational and semantic elements

Notes the following in the above example:

- The element `<b>` and the element `<strong>` are shown equally.
- The element `<i>` and the element `<em>` are shown equally.

However, there is an important difference:

- The `<b>` and `<i>` elements are usually shown in bold and italics, respectively, but have their own meaning in HTML.
- Elements `<strong>` and `<em>` are semantic elements.

The main difference lies in its purpose: `<strong>` indicates importance and `<em>` indicates emphasis. `<b>` draws attention without adding importance and `<i>` points to text with a different voice or character (e.g. technical terms or words of another language).

Although `<b>` and `<strong>` are usually shown in bold, only `<strong>` indicates great importance of the content. The visual aspect is controlled with CSS.

**IMPORTANT:** Choose the tag by the meaning of the content and use CSS to control the presentation.

### 5.2. Inline and block elements

Notes the following in the above example:

- All the elements in this section `<b>`, `<strong>`, `<i>`, `<em>`, `<mark>`, `<small>`, `<del>`, `<ins>`, `<sub>` and `<sup>` have in common that are shown side by side. We will see later that they are inline elements.
- The elements `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>`, `<hr>` and `<p>` by default occupy a complete line, so that the next element after one of these is in a line below. These elements are called block elements.

## 6. Citation and reference elements: `<blockquote>`, `<q>`, `<abbr>`, `<address>`, `<cite>`, and `<bdo>`.

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.4</title>
</head>

<body>

    <h1>Ejemplos de etiquetas HTML para citas y referencias</h1>

    <blockquote cite="https://www.aforismos.net/autor/isocrates/1.html">La prudencia intelectual
debe equilibrarse con la resolución práctica; la duda es útil en el análisis, pero paralizante
en la acción.</blockquote>

    <p>Sobre educación Isócrates dijo lo siguiente: <q>No te contentes con alabar a las gentes
de bien: imítalas.</q></p>

    <p>La <abbr title="United Nations Educational, Scientific and Cultural Organization">UNESCO</abbr> declaró Patrimonio de la humanidad en 2019 al Risco Caído y las
Montañas Sagradas de Gran Canaria.</p>

    <address>
        IES El Rincón<br>
        Av. José Sánchez Peñate, s/n<br>
        35010 Las Palmas de GC<br>
        España
    </address>

    <p><cite>El Rincón Seguro</cite> de José Francisco. Cambió el mundo de la Educación en
2026.</p>

    <bdo dir="rtl">Esto se escribe de derecha a izquierda.</bdo>

</body>

</html>
```

By right-click on `example-04.html` and then click on "Open with Live Server" the browser opens and shows the following:

![The result of the example of citations and references](imagenes/pagina-13-01.png)

> **Observe and experiment**
> The `<abbr>` element allows when you pass the mouse over UNESCO to show the meaning of its abbreviation.
>
> What does each tag in this example mean? Which elements are inline and which are block-level?

## 7. Comments in HTML.

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.5</title>
</head>

<body>

    <h1>Ejemplo de Comentarios</h1>

    <!-- <address>
        IES El Rincón<br>
        Av. José Sánchez Peñate, s/n<br>
        35010 Las Palmas de GC<br>
        España
    </address> -->

    <!-- Esto es otro comentario -->


</body>

</html>
```

By right-click on `example-05.html` and then click on "Open with Live Server" the browser opens and shows the following:

![The result of the HTML comment example](imagenes/pagina-14-01.png)

As you can see everything between `<!--` and `-->` you will not show up in the browser because they are comments.

## 8. Hyperlinks.

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.6</title>
</head>

<body>

    <h1>Ejemplos de Hiperenlace</h1>

    <!-- El ejemplo más sencillo de hiperenlace -->
    <p>Visita el <a href="https://www.ieselrincon.es">sitio web del IES El Rincón</a>.</p>

    <!-- target="_self" - Abre el documento en la misma ventana o tab dónde se hizo clic. -->
    <p><a href="https://www.ieselrincon.es" target="_self">IES El Rincón</a>. Con _self</p>

    <!-- target="_blank" - Abre el documento en una nueva ventana o tab. -->
    <p><a href="https://www.ieselrincon.es" target="_blank">IES El Rincón</a>. Con _blank</p>

    <!-- target="_parent" - Abre el documento en el iframe ó frame padre.
                            El resto de iframes superiores quedan igual.
                            Se comporta igual que _self en una página sin iframes. -->
    <p><a href="https://www.ieselrincon.es" target="_parent">IES El Rincón</a>. Con _parent</p>

    <!-- target="_top" - Abre el documento en el body de la ventana.
                         Se comporta igual que _self si no hay iframes.
                         Si hubiera iframes se eliminan todos. -->
    <p><a href="https://www.ieselrincon.es" target="_top">IES El Rincón</a>. Con _top</p>

</body>

</html>
```

By right-click on `example-06.html` and then click on "Open with Live Server" the browser opens and shows the following:

![The result of the example of hyperlinks](imagenes/pagina-15-01.png)

Clicking the link opens the IES El Rincón website in your browser.

> **Observe and experiment**
> Try to create several pages on your website, and go from page to page. Use different target attribute values. Experience to understand its operation.

### 8.1. Websites and web pages

The main difference is that a website is the complete set of several pages, while a website is just a document.

A website is made up of a set of pages that are linked to each other by hyperlinks, i.e. elements `<a>` as we have seen before.

## 9. Images.

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.7</title>
</head>
<body>
    <h1>Ejemplo de Imágenes</h1>

    <p><img src="img/Logo_Kojelo_Kuko_web-lFtm4Rfe.webp" alt="Logo"></p>

    <p><img src="https://kojelokuko.ieselrincon.es/assets/Logo_Kojelo_Kuko_web-lFtm4Rfe.webp"
             alt="Logo"></p>

</body>
</html>
```

By right-click on `example-07.html` and then click on "Open with Live Server" the browser opens and shows the following:

![Image absent in local route and logo loaded by external URL](imagenes/pagina-16-01.png)

The alternative text (the value of the `alt` attribute) is shown when the image cannot be loaded, for example, because it does not yet exist in the `img` folder of your project. In the previous code you will see "Logo"; in the capture a different alternative text was used.

Solve it by putting an image in the img folder in your project:

![Carpette img with project resources](imagenes/pagina-16-02.png)

You can get an INTERNET image from some web. See that when you right-click on a web image you have 2 interesting possibilities that we are going to use:

- Download the image to place it in your folder img. (For this you have the option) Save image as). The message depends on the web browser you use.
- Take the image link to place it directly in your HTML code. (For this is the option - Copy image address). The message depends on the web browser you use.

![Image menu in the browser: save image and copy address](imagenes/pagina-17-01.png)

By right-click on `example-07.html` and then click on "Open with Live Server" the browser opens and now shows the following:

![Results of the two images loaded correctly](imagenes/pagina-17-02.png)

> **Observe and experiment**
> The 2 most important attributes of the `<img>` element are:
>
> - The `src` attribute indicates the external URL or the location path on your website of the image to be displayed.
> - The `alt` attribute provides an alternative text for screen readers or when the image is not loaded. It is usually mandatory; a decorative image is `alt=""`.

A good place to get free images is:

- <https://unsplash.com/>

Here's the direct link to download a photo:

- <https://unsplash.com/es/fotos/mujer-con-vestido-crema-en-los-escalones-de-piedra-d8h0SuLm9jI>

**IMPORTANT:** Don't forget to mention the author.

![Unsplash page with author name and download option](imagenes/pagina-18-01.png)

### 9.1. Relative and absolute paths

When you want to locate a file, like an image, for example, we refer to its location on our website using a route.

There are relative paths and absolute paths.

The main difference between an absolute and a relative path is that an absolute path identifies the complete location of the resource (for example, a URL with protocol and domain, or a local URL `file:///`), while a relative path is resolved by taking the location of the document as its starting point.

In the following example, would you know where a relative path and an absolute "why" are used?

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.7.1</title>
</head>
<body>
    <h1>Ejemplo de Rutas absolutas y relativas</h1>

    <img src="img/image.webp" alt="an image">
    <img src="file:///C:/users/fulanito/documents/site/img/image.webp" alt="an image">

</body>
</html>
```

On websites it is appropriate to use relative paths for own resources, so that they remain valid when moving the entire site. If the resource is on another website you need your URL. A local route `file:///` is not a valid route to access the visitor's computer files from a page published by HTTP.

## 10. Favicon.

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/x-icon" href="img/favicon.ico">
    <title>Ej.8</title>
</head>
<body>
    <h1>Ejemplo de Favicon</h1>

</body>
</html>
```

The faicon can create it in <https://www.ionos.com/tools/favicon-generator> for example. Once you have created it, place it in the img folder.

![Favicon.ico file in the img folder](imagenes/pagina-20-01.png)

By right-click on `example-08.html` and then click on "Open with Live Server" the browser opens and shows the following:

![Favicon result on the browser tab](imagenes/pagina-20-02.png)

You get the faicon in the tab or tab of the browser.

If you don't get out, try to erase the cache and it'll probably get out of you.

## 11. Tables in HTML.

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.9</title>
</head>

<body>
    <h1>Ejemplo de Tabla</h1>
    <table>
        <caption>Horario de Clases</caption>
        <thead>
            <tr>
                <th>Lunes</th>
                <th>Martes</th>
                <th>Miércoles</th>
                <th>Jueves</th>
                <th>Viernes</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Matemáticas</td>
                <td>Lengua</td>
                <td>Historia</td>
                <td>Inglés</td>
                <td>Francés</td>
            </tr>
            <tr>
                <td>Francés</td>
                <td>Lengua</td>
                <td>Matemáticas</td>
                <td>Historia</td>
                <td>Inglés</td>
            </tr>
            <tr>
                <td>Inglés</td>
                <td>Francés</td>
                <td>Matemáticas</td>
                <td>Matemáticas</td>
                <td>Historia</td>
            </tr>
        </tbody>
        <tfoot>
            <tr>
                <td colspan="5">Sábados, Domingos y Festivos no hay clases</td>
            </tr>
        </tfoot>
    </table>
</body>

</html>
```

By right-click on `example-09.html` and then click on "Open with Live Server" the browser opens and shows the following:

![Result of the class schedule in table without borders](imagenes/pagina-21-01.png)

The original example adds borders using the `border="1"` attribute as follows:

`<table border="1">`

The result would be as follows:

![Table result with borders](imagenes/pagina-21-02.png)

**Note:** The `border` attribute of the table is obsolete. In modern HTML add the borders with CSS (for example, within `<style>` in element `<head>`):

```css
table, th, td {
    border: 1px solid black;
}

table {
    border-collapse: collapse;
}
```

As you can see, there are three sections:

- `<thead>`, identify the header of the table, where the days of the week are.
- `<tbody>`, identify the body of the table where the subjects are.
- `<tfoot>`, identify the foot of the table where is the message that indicates that Saturdays, Sundays and holidays are no class.

In each of the 3 sections it must be distinguished that it is structured by rows as follows:

- The element `<tr>` identifies a row. For example: the row of the header with the days of the week.
- Within every `<tr>` are the cells that in the case of the header or `<thead>` have `<th>` tags for each cell, and for the `<tbody>` and `<tfoot>` are `<td>` tags.

In addition to the above, it is interesting to note that if we want a cell to occupy more than one column we use the colspan attribute, while for a cell to occupy more than one row we use rowspan.

In our example in `<tfoot>` we have the attribute `colspan="5"` because we want that cell to occupy 5 columns.

> **Observe and experiment**
> Would you dare to create a first column that had the hours "And in the case of some subject like mathematics on Wednesday you would be able to join both hours in a single cell using rowspan?
>
> There are more elements related to the tables. See the HTML reference to learn more.

## 12. Lists in HTML.

Copy and paste the following HTML code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.10</title>
</head>

<body>
    <h1>Listas</h1>

    <h2>Lista desordenada</h2>
    <ul>
        <li>Matemáticas</li>
        <li>Teología</li>
        <li>Lección de Música</li>
    </ul>

    <h2>Lista ordenada</h2>
    <ol>
        <li>Nacer</li>
        <li>Reproducirse</li>
        <li>Morir</li>
    </ol>

    <h2>Lista descriptiva</h2>
    <dl>
        <dt>Matemáticas</dt>
        <dd>Estudio de los números, formas y estructuras.</dd>
        <dt>Teología</dt>
        <dd>Estudio de lo divino y de la relación entre Dios y los seres humanos.</dd>
        <dt>Lección de Música</dt>
        <dd>Clase para aprender a tocar un instrumento o cantar.</dd>
    </dl>
</body>

</html>
```

By right-click on `example-10.html` and then click on "Open with Live Server" the browser opens and shows the following:

![Results of the disorderly, orderly and descriptive lists](imagenes/pagina-23-01.png)

> **Observe and experiment**
> There are more elements related to the lists. There are even more types of lists. See the HTML reference to learn more.

## 13. Block and inline elements in HTML

### 13.1. How block and inline elements differ

The main difference between block and inline elements in HTML is how they occupy space and are visually organized on the page.

Block elements

- Line jump: They always start in a new line. The following element is placed below.
- Width: They occupy all the available width of your container (100% of the screen or box).
- Common examples: `<div>`, `<p>`, `<h1>` to `<h6>`, `<ul>`, `<li>`.

Inline elements (inline)

- Line jump: They do not start in a new line. They are placed next to each other, sharing horizontal space.
- Width: They only occupy the width strictly necessary to show their content.
- Common examples: `<span>`, `<a>`, `<strong>`, `<em>`, `<img>`.

### 13.2. List of inline and block elements

Below is a list of standard items in HTML. The block or inline classification describes your default presentation; CSS can change it. Some elements in this list do not generate a visible box by themselves. The nesting validity depends on the HTML content model, not the CSS `display` property.

#### 13.2.1. Block-level elements

By default, these elements usually start in a new line and occupy all the available width of your container.

- `<address>`: The author's contact information.
- `<article>`: Autonomous and independent content (articles, posts).
- `<aside>`: Indirect related content (side bars).
- `<blockquote>`: A quotation from another source.
- `<details>`: Unfolding box with interactive content.
- `<dialog>`: dialog box or floating window.
- `<div>`: Generic block container.
- `<dl>`: List of definitions.
- `<fieldset>`: Group of elements in a form.
- `<figcaption>`: Description or title of a figure (figure).
- `<figure>`: Independent content, such as images with illustrative text.
- `<footer>`: The page of a section or document.
- `<form>`: Interactive form.
- `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>`: Heads or titles of different levels.
- `<header>`: Head of a section or document.
- `<hgroup>`: Group of headers.
- `<hr>`: Horizontal rule (dividing line).
- `<li>`: Element of a list (ul or ol).
- `<main>`: Main and central content of the document.
- `<nav>`: Section containing navigation links.
- `<ol>`: Ordered list (numbered).
- `<p>`: Text paragraph.
- `<pre>`: Preformatted text (respect spaces and line leaps).
- `<section>`: Generic section of a document.
- `<table>`: Data table (behaves as a block in the flow).
- `<ul>`: Disordered list (with cartoons).

#### 13.2.2. Inline elements

By default, these elements are usually placed in line and occupy the space necessary for their content.

- `<a>`: Hyperlink or link.
- `<abbr>`: Abbreviation or acronym.
- `<audio>`: Audio player (without visible controls it is purely inline; with controls it acts similar to an inline object).
- `<b>`: Text to which attention is called without indicating great importance (usually in bold).
- `<bdi>`: Text insulation for two-way formatting.
- `<bdo>`: Text address (left to right or vice versa).
- `<br>`: Forced line jump into a text.
- `<button>`: Interactive button.
- `<canvas>`: Leg for interactive graphics using scripts.
- `<cite>`: Quote or reference to a creative work.
- `<code>`: Fragment of programming code.
- `<data>`: It links a content with a machine-readable translation.
- `<datalist>`: List of pre-defined options for input controls.
- `<del>`: Text deleted.
- `<dfn>`: Term to be defined.
- `<em>`: Specified text (usually in italics).
- `<embed>`: Container for external application or interactive content.
- `<i>`: Text with different voice or character, such as technicalities (usually in italics).
- `<iframe>`: Nired navigation context (floating frame).
- `<img>`: Embedded image.
- `<input>`: Data input field for forms.
- `<ins>`: Text inserted.
- `<kbd>`: User keyboard input.
- `<label>`: Tag for a form element.
- `<map>`: Interactive image map.
- `<mark>`: Text highlighted or marked.
- `<meter>`: Scale measure within a known range.
- `<noscript>`: Alternative content if the scripts are not supported.
- `<object>`: External resource (image, plugin, etc.).
- `<output>`: The result of a user's calculation or action.
- `<picture>`: Container for multiple fonts of adaptive images.
- `<progress>`: Bars of progress of a task.
- `<q>`: Short date inline.
- `<ruby>`, `<rt>`, `<rp>`: East Asia character pronunciation notes.
- `<s>`: Text that is no longer correct or relevant (deleted).
- `<samp>`: Sample output of a computer program.
- `<script>`: Executable script code.
- `<select>`: A drop-down menu of options in forms.
- `<slot>`: Web Components (Shadow DOM) position marker.
- `<small>`: Text of secondary comments or small letter.
- `<span>`: Generic inline container.
- `<strong>`: Text of great importance (usually in bold).
- `<sub>`: Subindex.
- `<sup>`: Superndice.
- `<template>`: Mechanism to store HTML content that is not immediately rendered.
- `<textarea>`: Multiline text editing control.
- `<time>`: Date or time specific.
- `<u>`: Text with non-textual notation (usually highlighted).
- `<var>`: Mathematical or programming variable.
- `<video>`: Video player.
- `<wbr>`: Optional line jump opportunity.

### 13.3. Nesting inline and block elements

#### 13.3.1. The general rule for block containers

Most block elements are designed to structure the page and can contain both other block elements and inline elements.

- Global contenders Tags: `<div>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<header>`, and `<main>`.
- What they can contain: Flow content (other blocks, paragraphs, lists, images, spans, etc.), respecting the specific restrictions of the element.

#### 13.3.2. Strict blocks (contain only inline elements)

Although they are block elements, the specification strictly prohibits them from containing other blocks within them. They only accept text or inline elements.

- Tags: `<p>` (paragraph) and headers (`<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>`).
- Common error: Meter a `<div>` or `<ul>` within a `<p>`. If you do, the browser will automatically close the paragraph internally, breaking your CSS structure.

#### 13.3.3. The Special Exception: The link (`<a>`)

Historically, the tag `<a>` (inline) could not contain blocks. However, HTML5 changed this rule.

- The current rule: A `<a>` link can contain block elements (such as `<div>`, `<h2>`, `<p>`) if the link context allows it. It cannot contain another `<a>` link or interactive content (such as `<button>`).
- Common use: Make a whole "card" or full section of an article a cliqueable link.

#### 13.3.4. List and table containers with strict nesting rules

Some tags have strict rules about which children they can contain.

- `<ul>` and `<ol>` can only have as direct children `<li>` elements. You can't put a `<div>` or `<p>` directly under a `<ul>`. (But within the `<li>` you can put what you want.)
- `<table>` can contain only `<caption>`, `<colgroup>`, `<thead>`, `<tbody>`, `<tfoot>` or `<tr>`.
- `<tr>` can contain only `<td>` or `<th>`.

#### 13.3.5. Inline elements (contain only inline elements)

Inline text elements can only contain text or other inline elements.

- Tags: `<span>`, `<strong>`, `<em>`, `<small>`, `<cite>`, etc.
- What they can contain: Other items inline (e.g. `<strong>` within `<span>`). Never a `<div>`, `<p>` or a list.

#### 13.3.6. Quick compatibility summary

The following table is an interesting summary:

| Parent tag | Can it contain blocks? | Can it contain inline elements or text? |
| --- | --- | --- |
| `<div>`, `<section>`, `<article>` | Yes | Yes |
| `<p>`, `<h1>`–`<h6>` | No. | Yes |
| `<a>` (link) | Yes, when your context allows and no interactive nested content | Yes |
| `<span>`, `<strong>` | No. | Yes |
| `<ul>`, `<ol>` | Only elements `<li>` as items of the list | Not directly; must be within `<li>` |

## 14. The Head element.

The element `<head>` is a metadata container.

Metadata are not shown on the page.

Metadata usually define the title of the document, the character set, styles, scripts and other metadata information, that is, it is not shown on the page itself.

An example with many metadata:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <!-- UTF-8 incluye los caracteres de todos los idiomas, por eso se recomienda siempre. -->
    <meta charset="UTF-8">

    <!-- Configuración para que tu sitio web se vea bien en todos los dispositivos -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Metadatos para SEO y autoría -->
    <meta name="description" content="Ejemplo de metadatos en HTML">
    <meta name="keywords" content="HTML, CSS, JavaScript">
    <meta name="author" content="Pedro Pérez">

    <title>Ej.11</title>
</head>

<body>
    <h1>Ejemplo con metadatos. En el body sólo se muestra esto</h1>
</body>

</html>
```

By right-click on `example-11.html` and then click on "Open with Live Server" the browser opens and shows the following:

![Results of the metadata example page](imagenes/pagina-28-01.png)

## 15. Semantic elements for the layout.

The semantic elements of Layout in HTML5 are tags that clearly describe the purpose of their content for the browser, search engines and screen readers.

![Layout diagram with header, nav, section, article, aside and footer](imagenes/pagina-29-01.png)

### 15.1. Main elements of structure

- `<header>`: Define the header of a page or section. It usually contains titles, logos or input data.
- `<nav>`: Contains the main navigation link blocks.
- `<main>`: It represents the main and central content of the document.
- `<section>`: Group thematic content related, usually with your own header.
- `<article>`: Define an autonomous, independent and reusable content block (such as a blog entry or news).
- `<aside>`: Contains secondary information, such as side bars, widgets or notes on the sidelines.
- `<footer>`: Define the page foot. It usually includes contact details, legal notices or links of interest.

### 15.2. Why use them?

- Accessibility: They help screen readers to guide people with visual disabilities.
- SEO: They make it easier for search engines to understand the hierarchy and relevance of information.
- Maintenance: They make the code cleaner and easier to read against the excessive use of generic containers like `<div>`.

## 16. HTML Style Guide.

When writing the code follows the following guidelines:

- We work with HTML5 today so use the following directive at the beginning of any HTML5 page:

`<!DOCTYPE html>`

- In our style guide, the names of the HTML tags should always go in lowercase.

`<html>`, `<body>`, `<head>`, `<img>`, etc.

- The names of the HTML attributes:
    - Always in lowercase.
    - The values are intertwined with double quotes.
    - Between the attribute, the symbol of = and the quotes there are no spaces.

`<img src="img/logo.jpg" alt="Logo">`

## 17. Entities, symbols and HTML emojis.

The reserved characters are replaced by entities:

For example:

- `<` (less than) = `&lt;`
- `>` (greater than) = `&gt;`

As you can see, the overall structure of an entity is as follows:

`&entity_name;`

The symbols not present on the keyboard also have an entity code with decimal or hexadecimal number as follows:

- `&#x20AC;` and `&#8364;` represent the symbol of the Euro, that is €

There are also emojis. Try the following:

- `&#128514;`
- `&#128509;`

Copy the following code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.12</title>
</head>

<body>
    <h1>Ejemplo de uso de entidades</h1>
    <br>
    <p>El siguiente código: 5 &amp;lt; 10</p>
    <p>se interpreta como: 5 &lt; 10</p>

    <br>
    <p>El siguiente código: 10 &amp;gt; 5</p>
    <p>se interpreta como: 10 &gt; 5</p>

    <br>
    <p>El siguiente código: O'Shanahan &amp;amp; Company</p>
    <p>se interpreta como: O'Shanahan &amp; Company</p>

    <br>
    <p>El siguiente código: 10&amp;euro; + 5&amp;#x20AC; + 15&amp;#8364;</p>
    <p>se interpreta como: 10&euro; + 5&#x20AC; + 15&#8364;</p>
</body>

</html>
```

By right-click on `example-12.html` and then click on "Open with Live Server" the browser opens and shows the following:

![Example result of HTML entities](imagenes/pagina-31-01.png)

## 18. iframes in HTML

An HTML iframe is to show an HTML page within another HTML page.

Copy the following code:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ej.13</title>
</head>

<body>
    <h1>Ejemplo de iframe</h1>

    <iframe src="example-02.html" name="iframe_a" height="50" width="50" title="Ejemplo de iframe"></iframe>

    <p><a href="https://www.google.es" target="iframe_a">Google</a></p>
</body>

</html>
```

By right-click on `example-13.html` and then click on "Open with Live Server" the browser opens and shows the following:

![The result of the iframe example](imagenes/pagina-32-01.png)

> **Note:** Not all external pages allow it to be displayed within `<iframe>`. If an external site blocks the load, try another HTML document from your own project.

## References

- [HTML Reference (MDN)](https://developer.mozilla.org/es/docs/Web/HTML)
- [World Wide Web Consortium (W3C)](https://www.w3.org/)
