<p align="right">
  <a href="./LND-UT2-HTML-Basico.md" title="Español"><img src="../flags/es.svg" width="40" height="24" alt="Español"></a>
  <a href="./LND-UT2-HTML-Basico.en.md" title="English"><img src="../flags/gb.svg" width="40" height="24" alt="English"></a>
</p>

# U.T. 2 — HTML básico

*Una guía muy práctica: aprende haciendo*

## Contenido

- [0. Antes de empezar](#0-antes-de-empezar)
    - [0.1. W3C Offline HTML Validator](#01-w3c-offline-html-validator)
- [1. El documento más sencillo en HTML](#1-el-documento-más-sencillo-en-html)
- [2. Estructura de un documento HTML](#2-estructura-de-un-documento-html)
- [3. Cabeceras HTML](#3-cabeceras-html)
- [4. Los elementos `<p>`, `<hr>`, `<pre>` y `<br>`](#4-los-elementos-p-hr-pre-y-br)
    - [4.1. Elementos vacíos en HTML5.](#41-elementos-vacíos-en-html5)
- [5. Los elementos para formatear `<b>`, `<strong>`, `<i>`, `<em>`, `<mark>`, `<small>`, `<del>`, `<ins>`, `<sub>` y `<sup>`.](#5-los-elementos-para-formatear-b-strong-i-em-mark-small-del-ins-sub-y-sup)
    - [5.1. Elementos procedimentales vs semánticos](#51-elementos-procedimentales-vs-semánticos)
    - [5.2. Elementos en línea vs en bloque](#52-elementos-en-línea-vs-en-bloque)
- [6. Elementos para citas y referencias: `<blockquote>`, `<q>`, `<abbr>`, `<address>`, `<cite>`, y `<bdo>`.](#6-elementos-para-citas-y-referencias-blockquote-q-abbr-address-cite-y-bdo)
- [7. Comentarios en HTML.](#7-comentarios-en-html)
- [8. Hiperenlaces.](#8-hiperenlaces)
    - [8.1. Sitio web vs Página web](#81-sitio-web-vs-página-web)
- [9. Imágenes.](#9-imágenes)
    - [9.1. Rutas relativas vs absolutas](#91-rutas-relativas-vs-absolutas)
- [10. Favicon.](#10-favicon)
- [11. Tablas en HTML.](#11-tablas-en-html)
- [12. Listas en HTML.](#12-listas-en-html)
- [13. Elementos en bloque y en línea en HTML.](#13-elementos-en-bloque-y-en-línea-en-html)
    - [13.1. Diferencia entre elementos en bloque y elementos en línea.](#131-diferencia-entre-elementos-en-bloque-y-elementos-en-línea)
    - [13.2. Listado de elementos en línea y elementos en bloque.](#132-listado-de-elementos-en-línea-y-elementos-en-bloque)
        - [13.2.1. Elementos en Bloque (Block-level elements)](#1321-elementos-en-bloque-block-level-elements)
        - [13.2.2. Elementos en Línea (Inline elements)](#1322-elementos-en-línea-inline-elements)
    - [13.3. Cómo encajan elementos en línea y elementos en bloque.](#133-cómo-encajan-elementos-en-línea-y-elementos-en-bloque)
        - [13.3.1. La Regla General (Contenedores en Bloque)](#1331-la-regla-general-contenedores-en-bloque)
        - [13.3.2. Bloques Estrictos (Solo contienen elementos en línea)](#1332-bloques-estrictos-solo-contienen-elementos-en-línea)
        - [13.3.3. La Excepción Especial: El enlace (`<a>`)](#1333-la-excepción-especial-el-enlace-a)
        - [13.3.4. Contenedores de Listas y Tablas (Estructuras Rígidas)](#1334-contenedores-de-listas-y-tablas-estructuras-rígidas)
        - [13.3.5. Elementos en Línea (Solo contienen elementos en línea)](#1335-elementos-en-línea-solo-contienen-elementos-en-línea)
        - [13.3.6. Resumen rápido de compatibilidad](#1336-resumen-rápido-de-compatibilidad)
- [14. El elemento Head.](#14-el-elemento-head)
- [15. Elementos semánticos para el layout.](#15-elementos-semánticos-para-el-layout)
    - [15.1. Principales elementos de estructura](#151-principales-elementos-de-estructura)
    - [15.2. ¿Por qué usarlos?](#152-por-qué-usarlos)
- [16. Guía de estilos de HTML.](#16-guía-de-estilos-de-html)
- [17. Entidades, símbolos y emojis HTML.](#17-entidades-símbolos-y-emojis-html)
- [18. iframes en HTML](#18-iframes-en-html)
- [Referencias](#referencias)

## 0. Antes de empezar

- Descarga e instala Visual Studio Code.
- Descarga e instala Git.
- Clona el proyecto de ejemplos siguiente: <https://github.com/tcrurav/LND-HTML-EXAMPLES.git>.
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
    - Todos los ficheros deben estar formateados (usar opción Format Document de Visual Studio Code) con las tabulaciones a 4 espacios.
    - Los nombres de los ficheros deben estar con `hyphen-case` ó `kebab-case` en minúsculas.

### 0.1. W3C Offline HTML Validator

Instala la extensión (o plugin en inglés) que se llama “W3C Offline HTML Validator” para poder validar tus documentos HTML.

![Instalación de la extensión W3C Offline HTML Validator en Visual Studio Code](imagenes/pagina-04-01.png)

Comprueba siempre que tengas un documento HTML que en la parte de abajo a la izquierda tu documento no tiene errores y por tanto pasa el W3C.

![Barra de estado del validador sin errores](imagenes/pagina-04-02.png)

Cuando hay errores verías algo así:

![Barra de estado del validador con errores](imagenes/pagina-04-03.png)

El World Wide Web Consortium (W3C) es la organización internacional principal que desarrolla estándares abiertos para garantizar el crecimiento y la interoperabilidad de la Web.

La web del W3C es <https://www.w3.org/>.

Siempre deberías crear documentos HTML que cumplan con W3C.

## 1. El documento más sencillo en HTML

En Visual Studio Code abre una carpeta “basic-html-exercise”.

**MUY IMPORTANTE:** Siempre que vas a hacer un nuevo proyecto todos los ficheros de ese proyecto están en una carpeta y en Visual Studio Code debes abrir dicha carpeta. No abras los ficheros aisladamente.

A continuación, crea un documento `index.html`, y en él escribe “html” hasta que veas la opción para abrir un documento HTML5:

![Selección de html:5 en Emmet de Visual Studio Code](imagenes/pagina-05-01.png)

Te saldrá un código que debes modificar hasta que coincida con el siguiente:

![Código de index.html del primer ejercicio](imagenes/pagina-05-02.png)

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

Antes de seguir asegúrate que tienes instalada la extensión “Live Server”:

![Instalación de la extensión Live Server](imagenes/pagina-05-03.png)

A continuación, muestra el resultado de la página `index.html` que acabas de crear. Para ello haz clic derecho sobre el fichero `index.html` y selecciona “Open with Live Server”:

![Menú contextual Open with Live Server](imagenes/pagina-05-04.png)

El resultado es tu primer documento HTML en el navegador:

![Primer documento HTML en el navegador: título de pestaña y encabezado](imagenes/pagina-06-01.png)

Observa en el pantallazo anterior que:

- “Ej.1” es la etiqueta `<title>` que escribiste en el código HTML.
- “Ejercicio 1” es el contenido de la etiqueta `<h1>` que escribiste en el código HTML.

> **Observa y Prueba**
> Prueba a cambiar los valores anteriores de `<title>` y `<h1>` para que veas los cambios que se producen en tu página `index.html`.

## 2. Estructura de un documento HTML

Es importante que comprendas la estructura de un documento HTML. Siempre contiene las siguientes partes:

- La declaración `<!DOCTYPE html>` indica que se trata de un documento HTML5.
- El elemento `<html>` es el elemento raíz del documento. Este elemento lo engloba todo.
- El elemento `<head>`. Es la parte que contiene metadatos, como el título de la página, que realmente no aparece en el navegador web, salvo en la pestaña que realmente no está en el contenido de la página.
- El elemento `<body>`. Es la parte que va a aparecer en el navegador web.

![Estructura HTML: head y body resaltados en Visual Studio Code](imagenes/pagina-07-01.png)

## 3. Cabeceras HTML

Las cabeceras se definen desde `<h1>` hasta `<h6>`:

Copia y pega el siguiente código HTML:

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

Al hacer clic derecho sobre `example-01.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado del ejemplo de los seis niveles de encabezados](imagenes/pagina-07-02.png)

Las cabeceras se pueden usar para lo siguiente:

- `<h1>` - Título de la página.
- `<h2>` - Títulos de secciones.
- `<h3>` - Títulos de subsecciones.

**IMPORTANTE:** Como buena práctica, usa un único `<h1>` para el título principal de cada página.

## 4. Los elementos `<p>`, `<hr>`, `<pre>` y `<br>`

Copia y pega el siguiente código HTML:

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

Al hacer clic derecho sobre `example-02.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado de los párrafos, la línea horizontal, el texto preformateado y el salto de línea](imagenes/pagina-09-01.png)

Observa lo siguiente:

- El elemento `<p>` sirve para mostrar un párrafo. No tiene en cuenta los saltos de línea en el código. Crea un párrafo.
- El elemento `<hr>` representa una separación temática y normalmente se muestra como una línea horizontal.
- El elemento `<pre>` coloca el texto respetando los saltos de línea tecleados en el código.
- El elemento `<br>` crea un salto de línea.

### 4.1. Elementos vacíos en HTML5.

> **Observa y Prueba**
> Los elementos `<hr>` y `<br>` son elementos vacíos: no contienen otros elementos ni necesitan etiqueta de cierre. En HTML5 se escriben normalmente `<hr>` y `<br>`; la barra final de `<hr/>` y `<br/>` también se admite, aunque no es necesaria.

## 5. Los elementos para formatear `<b>`, `<strong>`, `<i>`, `<em>`, `<mark>`, `<small>`, `<del>`, `<ins>`, `<sub>` y `<sup>`.

Copia y pega el siguiente código HTML:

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

Al hacer clic derecho sobre `example-03.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado del ejemplo de etiquetas para formatear el texto](imagenes/pagina-11-01.png)

### 5.1. Elementos procedimentales vs semánticos

Observa lo siguiente en el ejemplo anterior:

- El elemento `<b>` y el elemento `<strong>` se muestran igual.
- El elemento `<i>` y el elemento `<em>` se muestran igual.

Sin embargo, hay una importante diferencia:

- Los elementos `<b>` y `<i>` suelen mostrarse en negrita y cursiva, respectivamente, pero tienen significado propio en HTML.
- Los elementos `<strong>` y `<em>` son elementos semánticos.

La diferencia principal radica en su propósito: `<strong>` indica importancia y `<em>` indica énfasis. `<b>` llama la atención sin añadir importancia y `<i>` señala texto con voz o carácter distinto (por ejemplo, términos técnicos o palabras de otro idioma).

Aunque `<b>` y `<strong>` suelen mostrarse en negrita, solo `<strong>` indica gran importancia del contenido. El aspecto visual se controla con CSS.

**IMPORTANTE:** Elige la etiqueta por el significado del contenido y utiliza CSS para controlar la presentación.

### 5.2. Elementos en línea vs en bloque

Observa lo siguiente en el ejemplo anterior:

- Todos los elementos de esta sección `<b>`, `<strong>`, `<i>`, `<em>`, `<mark>`, `<small>`, `<del>`, `<ins>`, `<sub>` y `<sup>` tienen en común que se muestran uno al lado del otro. Veremos más adelante que son elementos en línea.
- Los elementos `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>`, `<hr>` y `<p>` ocupan por defecto una línea completa, de forma que el siguiente elemento después de uno de estos se encuentra en una línea más abajo. Estos elementos se llaman elementos en bloque.

## 6. Elementos para citas y referencias: `<blockquote>`, `<q>`, `<abbr>`, `<address>`, `<cite>`, y `<bdo>`.

Copia y pega el siguiente código HTML:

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

Al hacer clic derecho sobre `example-04.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado del ejemplo de citas y referencias](imagenes/pagina-13-01.png)

> **Observa y Prueba**
> El elemento  `<abbr>` permite que cuando pasas el ratón por encima de UNESCO se muestre el significado de su abreviatura.
>
> ¿Qué significado aporta cada una de las etiquetas de este ejemplo? ¿Cuáles son en línea y cuáles en bloque?

## 7. Comentarios en HTML.

Copia y pega el siguiente código HTML:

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

Al hacer clic derecho sobre `example-05.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado del ejemplo de comentarios HTML](imagenes/pagina-14-01.png)

Como puedes observar todo lo que se encuentre entre `<!--` y `-->` no se mostrará en el navegador porque son comentarios.

## 8. Hiperenlaces.

Copia y pega el siguiente código HTML:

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

Al hacer clic derecho sobre `example-06.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado del ejemplo de hiperenlaces](imagenes/pagina-15-01.png)

Como ves al hacer clic se te abre en el navegador la web del IES El Rincón.

> **Observa y Prueba**
> Prueba a crear varias páginas en tu sitio web, e ir de una página a otra. Usa diferentes valores del atributo target. Experimenta para entender su funcionamiento.

### 8.1. Sitio web vs Página web

La diferencia principal es que un sitio web es el conjunto completo de varias páginas, mientras que una página web es solo un documento.

Un sitio web está formado por un conjunto de páginas que están enlazadas unas con otras mediante hiperenlaces, es decir elementos `<a>` como el que hemos visto anteriormente.

## 9. Imágenes.

Copia y pega el siguiente código HTML:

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

Al hacer clic derecho sobre `example-07.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Imagen ausente en ruta local y logotipo cargado mediante URL externa](imagenes/pagina-16-01.png)

El texto alternativo (el valor del atributo `alt`) se muestra cuando la imagen no puede cargarse, por ejemplo, porque todavía no existe en la carpeta `img` de tu proyecto. En el código anterior se verá «Logo»; en la captura se utilizó un texto alternativo distinto.

Resuélvelo poniendo una imagen en la carpeta img en tu proyecto:

![Carpeta img con los recursos del proyecto](imagenes/pagina-16-02.png)

Puedes conseguir una imagen de INTERNET de alguna web. Fíjate que cuando haces clic derecho sobre una imagen de una web tienes 2 posibilidades interesantes que vamos a usar:

- Bajarte la imagen para colocarla en tu carpeta img. (Para esto tienes la opción “Save image as…”. El mensaje depende del navegador web que uses.
- Tomar el enlace de la imagen para colocarla directamente en tu código HTML. (Para esto es la opción “Copy image address…”. El mensaje depende del navegador web que uses.

![Menú de imagen en el navegador: guardar imagen y copiar dirección](imagenes/pagina-17-01.png)

Al hacer clic derecho sobre `example-07.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra ahora sí lo siguiente:

![Resultado de las dos imágenes cargadas correctamente](imagenes/pagina-17-02.png)

> **Observa y Prueba**
> Los 2 atributos más importantes del elemento `<img>` son:
>
> - El atributo `src` indica la URL externa o la ruta de la ubicación en tu sitio web de la imagen que se va a mostrar.
> - El atributo `alt` proporciona un texto alternativo para lectores de pantalla o cuando no se carga la imagen. Normalmente es obligatorio; una imagen decorativa lleva `alt=""`.

Un buen lugar para conseguir imágenes gratuitas es:

- <https://unsplash.com/>

Aquí tienes el enlace directo para descargar una foto:

- <https://unsplash.com/es/fotos/mujer-con-vestido-crema-en-los-escalones-de-piedra-d8h0SuLm9jI>

**IMPORTANTE:** No te olvides de mencionar al autor.

![Página de Unsplash con el nombre del autor y la opción de descarga](imagenes/pagina-18-01.png)

### 9.1. Rutas relativas vs absolutas

Cuando se quiere ubicar un archivo, como una imagen, por ejemplo, hacemos referencia a su ubicación en nuestro sitio web utilizando una ruta.

Existen rutas relativas y rutas absolutas.

La principal diferencia entre una ruta absoluta y una relativa es que una ruta absoluta identifica la ubicación completa del recurso (por ejemplo, una URL con protocolo y dominio, o una URL local `file:///`), mientras que una ruta relativa se resuelve tomando como punto de partida la ubicación del documento.

¿En el siguiente ejemplo sabrías decir dónde se usa una ruta relativa y una absoluta? ¿por qué?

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

En páginas web conviene usar rutas relativas para los recursos propios, de modo que sigan siendo válidas al mover el sitio completo. Si el recurso está en otro sitio web necesitas su URL. Una ruta local `file:///` no es una ruta válida para acceder a archivos del ordenador del visitante desde una página publicada por HTTP.

## 10. Favicon.

Copia y pega el siguiente código HTML:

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

El favicon lo puedes crear en <https://www.ionos.com/tools/favicon-generator> por ejemplo. Una vez lo hayas creado colócalo en la carpeta img.

![Archivo favicon.ico en la carpeta img](imagenes/pagina-20-01.png)

Al hacer clic derecho sobre `example-08.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado del favicon en la pestaña del navegador](imagenes/pagina-20-02.png)

Te sale el favicon en el tab ó pestaña del navegador.

Si no te sale prueba a borrar la caché y seguramente te saldrá.

## 11. Tablas en HTML.

Copia y pega el siguiente código HTML:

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

Al hacer clic derecho sobre `example-09.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado del horario de clases en tabla sin bordes](imagenes/pagina-21-01.png)

El ejemplo original añade bordes utilizando el atributo `border="1"` de la siguiente manera:

`<table border="1">`

El resultado sería el siguiente:

![Resultado de la tabla con bordes](imagenes/pagina-21-02.png)

**Nota:** El atributo `border` de la tabla es obsoleto. En HTML moderno añade los bordes con CSS (por ejemplo, dentro de `<style>` en el elemento `<head>`):

```css
table, th, td {
    border: 1px solid black;
}

table {
    border-collapse: collapse;
}
```

Como puedes observar hay tres secciones:

- `<thead>`, identifica la cabecera de la tabla, donde están los días de la semana.
- `<tbody>`, identifica el cuerpo de la tabla dónde están las asignaturas.
- `<tfoot>`, identifica el pie de la tabla dónde está el mensaje que indica que sábados, domingos y festivos no hay clase. ¡Menos mal!

En cada una de las 3 secciones hay que distinguir que se estructura por filas de la siguiente manera:

- El elemento `<tr>` identifica una fila. Por ejemplo: la fila de la cabecera con los días de la semana.
- Dentro de cada `<tr>` están las celdas que en el caso de la cabecera ó `<thead>` tiene etiquetas `<th>` para cada celda, y para el `<tbody>` y el `<tfoot>` son etiquetas `<td>`.

A parte de lo anterior es interesante destacar que si queremos que una celda ocupe más de una columna usamos el atributo colspan, mientras que para que una celda ocupe más de una fila usamos rowspan.

En nuestro ejemplo en el `<tfoot>` tenemos el atributo `colspan="5"` porque queremos que esa celda ocupe 5 columnas.

> **Observa y Prueba**
> ¿Te atreverías a crear una primera columna que tuviera las horas? ¿Y en el caso de alguna asignatura como matemáticas los miércoles serías capaz de unir ambas horas en una sola celda usando rowspan?
>
> Hay más elementos relacionados con las tablas. Consulta la referencia de HTML para aprender más.

## 12. Listas en HTML.

Copia y pega el siguiente código HTML:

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

Al hacer clic derecho sobre `example-10.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado de las listas desordenada, ordenada y descriptiva](imagenes/pagina-23-01.png)

> **Observa y Prueba**
> Hay más elementos relacionados con las listas. Incluso hay más tipos de listas. Consulta la referencia de HTML para aprender más.

## 13. Elementos en bloque y en línea en HTML.

### 13.1. Diferencia entre elementos en bloque y elementos en línea.

La principal diferencia entre los elementos en bloque y en línea en HTML es cómo ocupan el espacio y se organizan visualmente en la página.

**Elementos en bloque (block)**

- Salto de línea: Siempre empiezan en una nueva línea. El siguiente elemento se coloca abajo.
- Ancho: Ocupan todo el ancho disponible de su contenedor (el 100% de la pantalla o caja).
- Ejemplos comunes: `<div>`, `<p>`, `<h1>` hasta `<h6>`, `<ul>`, `<li>`.

**Elementos en línea (inline)**

- Salto de línea: No empiezan en una nueva línea. Se colocan uno al lado del otro, compartiendo espacio horizontal.
- Ancho: Solo ocupan el ancho estrictamente necesario para mostrar su contenido.
- Ejemplos comunes: `<span>`, `<a>`, `<strong>`, `<em>`, `<img>`.

### 13.2. Listado de elementos en línea y elementos en bloque.

A continuación se presenta un listado de elementos habituales en HTML. La clasificación en bloque o en línea describe su presentación por defecto; CSS puede cambiarla. Algunos elementos de esta lista no generan una caja visible por sí mismos. La validez del anidamiento depende del modelo de contenido HTML, no de la propiedad CSS `display`.

#### 13.2.1. Elementos en Bloque (Block-level elements)

Por defecto, estos elementos suelen comenzar en una nueva línea y ocupar todo el ancho disponible de su contenedor.

- `<address>`: Información de contacto del autor.
- `<article>`: Contenido autónomo e independiente (artículos, posts).
- `<aside>`: Contenido relacionado de forma indirecta (barras laterales).
- `<blockquote>`: Sección que cita a otra fuente.
- `<details>`: Caja desplegable de contenido interactivo.
- `<dialog>`: Caja de diálogo o ventana flotante.
- `<div>`: Contenedor genérico en bloque.
- `<dl>`: Lista de definiciones.
- `<fieldset>`: Agrupación de elementos en un formulario.
- `<figcaption>`: Descripción o título de una figura (figure).
- `<figure>`: Contenido independiente, como imágenes con texto ilustrativo.
- `<footer>`: Pie de página de una sección o documento.
- `<form>`: Formulario interactivo.
- `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>`: Encabezados o títulos de diferentes niveles.
- `<header>`: Cabecera de una sección o documento.
- `<hgroup>`: Grupo de encabezados.
- `<hr>`: Regla horizontal (línea divisoria).
- `<li>`: Elemento de una lista (ul o ol).
- `<main>`: Contenido principal y central del documento.
- `<nav>`: Sección que contiene enlaces de navegación.
- `<ol>`: Lista ordenada (numerada).
- `<p>`: Párrafo de texto.
- `<pre>`: Texto preformateado (respeta espacios y saltos de línea).
- `<section>`: Sección genérica de un documento.
- `<table>`: Tabla de datos (se comporta como bloque en el flujo).
- `<ul>`: Lista desordenada (con viñetas).

#### 13.2.2. Elementos en Línea (Inline elements)

Por defecto, estos elementos suelen colocarse en línea y ocupar el espacio necesario para su contenido.

- `<a>`: Hipervínculo o enlace.
- `<abbr>`: Abreviatura o acrónimo.
- `<audio>`: Reproductor de audio (sin controles visibles es puramente en línea; con controles actúa similar a un objeto en línea).
- `<b>`: Texto al que se llama la atención sin indicar gran importancia (normalmente en negrita).
- `<bdi>`: Aislamiento de texto para formateo bidireccional.
- `<bdo>`: Dirección del texto (izquierda a derecha o viceversa).
- `<br>`: Salto de línea forzado dentro de un texto.
- `<button>`: Botón interactivo.
- `<canvas>`: Lienzo para gráficos interactivos mediante scripts.
- `<cite>`: Cita o referencia a una obra creativa.
- `<code>`: Fragmento de código de programación.
- `<data>`: Vincula un contenido con una traducción legible por máquina.
- `<datalist>`: Lista de opciones predefinidas para controles de entrada.
- `<del>`: Texto eliminado.
- `<dfn>`: Término que se va a definir.
- `<em>`: Texto enfatizado (generalmente en cursiva).
- `<embed>`: Contenedor para una aplicación externa o contenido interactivo.
- `<i>`: Texto con voz o carácter distinto, como tecnicismos (normalmente en cursiva).
- `<iframe>`: Contexto de navegación anidado (marco flotante).
- `<img>`: Imagen empotrada.
- `<input>`: Campo de entrada de datos para formularios.
- `<ins>`: Texto insertado.
- `<kbd>`: Entrada de teclado del usuario.
- `<label>`: Etiqueta para un elemento de formulario.
- `<map>`: Mapa de imagen interactivo.
- `<mark>`: Texto resaltado o marcado.
- `<meter>`: Medida escalar dentro de un rango conocido.
- `<noscript>`: Contenido alternativo si los scripts no están soportados.
- `<object>`: Recurso externo (imagen, plugin, etc.).
- `<output>`: Resultado de un cálculo o acción del usuario.
- `<picture>`: Contenedor para múltiples fuentes de imágenes adaptativas.
- `<progress>`: Barra de progreso de una tarea.
- `<q>`: Cita corta en línea.
- `<ruby>`, `<rt>`, `<rp>`: Anotaciones de pronunciación de caracteres de Asia oriental.
- `<s>`: Texto que ya no es correcto o relevante (tachado).
- `<samp>`: Salida de muestra de un programa de computadora.
- `<script>`: Código de script ejecutable.
- `<select>`: Menú desplegable de opciones en formularios.
- `<slot>`: Marcador de posición en Web Components (Shadow DOM).
- `<small>`: Texto de comentarios secundarios o letra pequeña.
- `<span>`: Contenedor genérico en línea.
- `<strong>`: Texto de gran importancia (generalmente en negrita).
- `<sub>`: Subíndice.
- `<sup>`: Superíndice.
- `<template>`: Mecanismo para almacenar contenido HTML que no se renderiza de inmediato.
- `<textarea>`: Control de edición de texto multilínea.
- `<time>`: Fecha u hora específica.
- `<u>`: Texto con anotación no textual (normalmente subrayado).
- `<var>`: Variable matemática o de programación.
- `<video>`: Reproductor de video.
- `<wbr>`: Oportunidad de salto de línea opcional.

### 13.3. Cómo encajan elementos en línea y elementos en bloque.

#### 13.3.1. La Regla General (Contenedores en Bloque)

La mayoría de los elementos en bloque están diseñados para estructurar la página y pueden contener tanto otros elementos en bloque como elementos en línea.

- Etiquetas contenedoras globales: `<div>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<header>`, y `<main>`.
- Qué pueden contener: Contenido de flujo (otros bloques, párrafos, listas, imágenes, spans, etc.), respetando las restricciones específicas del elemento.

#### 13.3.2. Bloques Estrictos (Solo contienen elementos en línea)

Aunque son elementos en bloque, la especificación prohíbe estrictamente que contengan otros bloques dentro de ellos. Solo aceptan texto o elementos en línea.

- Etiquetas: `<p>` (párrafo) y los encabezados (`<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>`).
- Error común: Meter un `<div>` o una `<ul>` dentro de un `<p>`. Si lo haces, el navegador cerrará el párrafo automáticamente de forma interna, rompiendo tu estructura CSS.

#### 13.3.3. La Excepción Especial: El enlace (`<a>`)

Históricamente, la etiqueta `<a>` (en línea) no podía contener bloques. Sin embargo, HTML5 cambió esta regla.

- La regla actual: Un enlace `<a>` puede contener elementos en bloque (como `<div>`, `<h2>`, `<p>`) si el contexto del enlace lo permite. No puede contener otro enlace `<a>` ni contenido interactivo (como un `<button>`).
- Uso común: Hacer que toda una "tarjeta" o sección completa de un artículo sea un enlace cliqueable.

#### 13.3.4. Contenedores de Listas y Tablas (Estructuras Rígidas)

Ciertas etiquetas tienen reglas de parentesco exclusivas y muy estrictas:

- `<ul>` y `<ol>` solo pueden tener como hijos directos a elementos `<li>`. No puedes meter un `<div>` o un `<p>` directamente bajo un `<ul>`. (Pero dentro del `<li>` sí puedes meter lo que quieras).
- `<table>` solo puede contener `<caption>`, `<colgroup>`, `<thead>`, `<tbody>`, `<tfoot>` o `<tr>`.
- `<tr>` solo puede contener `<td>` o `<th>`.

#### 13.3.5. Elementos en Línea (Solo contienen elementos en línea)

Los elementos de texto en línea solo pueden contener texto u otros elementos en línea.

- Etiquetas: `<span>`, `<strong>`, `<em>`, `<small>`, `<cite>`, etc.
- Qué pueden contener: Otros elementos en línea (por ejemplo, un `<strong>` dentro de un `<span>`). Nunca un `<div>`, un `<p>` o una lista.

#### 13.3.6. Resumen rápido de compatibilidad

La siguiente tabla es un resumen interesante:

| Si la etiqueta padre es... | ¿Puede contener bloques? | ¿Puede contener elementos en línea o texto? |
| --- | --- | --- |
| `<div>`, `<section>`, `<article>` | Sí | Sí |
| `<p>`, `<h1>`–`<h6>` | No | Sí |
| `<a>` (enlace) | Sí, cuando su contexto lo permite y sin contenido interactivo anidado | Sí |
| `<span>`, `<strong>` | No | Sí |
| `<ul>`, `<ol>` | Solo los elementos `<li>` como ítems de la lista | No directamente; deben ir dentro de `<li>` |

## 14. El elemento Head.

El elemento `<head>` es un contenedor de metadatos.

Los metadatos no se muestran en la página.

Por lo general, los metadatos definen el título del documento, el juego de caracteres, los estilos, los scripts y otra información de metadatos, es decir que no se muestra en la página propiamente dicha.

Un ejemplo con muchos metadatos:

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

Al hacer clic derecho sobre `example-11.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado de la página de ejemplo de metadatos](imagenes/pagina-28-01.png)

## 15. Elementos semánticos para el layout.

Los elementos semánticos de layout en HTML5 son etiquetas que describen claramente el propósito de su contenido para el navegador, los buscadores y los lectores de pantalla.

![Diagrama del layout con header, nav, section, article, aside y footer](imagenes/pagina-29-01.png)

### 15.1. Principales elementos de estructura

- `<header>`: Define la cabecera de una página o sección. Suele contener títulos, logotipos o datos de introducción.
- `<nav>`: Contiene los bloques de enlaces principales de navegación.
- `<main>`: Representa el contenido principal y central del documento.
- `<section>`: Agrupa contenido temático relacionado, normalmente con su propio encabezado.
- `<article>`: Define un bloque de contenido autónomo, independiente y reutilizable (como una entrada de blog o noticia).
- `<aside>`: Contiene información secundaria, como barras laterales, widgets o notas al margen.
- `<footer>`: Define el pie de página. Suele incluir datos de contacto, avisos legales o enlaces de interés.

### 15.2. ¿Por qué usarlos?

- Accesibilidad: Ayudan a los lectores de pantalla a orientar a personas con discapacidad visual.
- SEO: Facilitan que los motores de búsqueda entiendan la jerarquía y relevancia de la información.
- Mantenimiento: Hacen que el código sea más limpio y fácil de leer frente al uso excesivo de contenedores genéricos como `<div>`.

## 16. Guía de estilos de HTML.

A la hora de escribir el código sigue las siguientes pautas:

- Trabajamos hoy en día con HTML5 así que usa la siguiente directiva al principio de cualquier página HTML5:

`<!DOCTYPE html>`

- En nuestra guía de estilo, los nombres de las etiquetas HTML deben ir siempre en minúsculas.

`<html>`, `<body>`, `<head>`, `<img>`, etc…

- Los nombres de los atributos HTML:
    - Siempre en minúsculas.
    - Los valores van entrecomillados con dobles comillas.
    - Entre el atributo, el símbolo de = y las comillas no hay espacios.

`<img src="img/logo.jpg" alt="Logo">`

## 17. Entidades, símbolos y emojis HTML.

Los caracteres reservados se reemplazan por entidades:

Por ejemplo:

- `<` (less than) = `&lt;`
- `>` (greater than) = `&gt;`

Como se puede ver la estructura general de una entidad es la siguiente:

`&entity_name;`

Los símbolos no presentes en el teclado también tienen un código de entidad con número en decimal o hexadecimal como los siguientes:

- `&#x20AC;` y `&#8364;` representan el símbolo del Euro, o sea €

Hay también emojis. Prueba los siguientes:

- `&#128514;`
- `&#128509;`

Copia el siguiente código:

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

Al hacer clic derecho sobre `example-12.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado del ejemplo de entidades HTML](imagenes/pagina-31-01.png)

## 18. iframes en HTML

Un iframe HTML es para mostrar una página HTML dentro de otra página HTML.

Copia el siguiente código:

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

Al hacer clic derecho sobre `example-13.html` y posteriormente clic sobre “Open with Live Server” se abre el navegador y muestra lo siguiente:

![Resultado del ejemplo de iframe](imagenes/pagina-32-01.png)

> **Nota:** No todas las páginas externas permiten que se las muestre dentro de un `<iframe>`. Si un sitio externo bloquea la carga, prueba con otro documento HTML de tu propio proyecto.

## Referencias

- [Referencia de HTML (MDN)](https://developer.mozilla.org/es/docs/Web/HTML)
- [World Wide Web Consortium (W3C)](https://www.w3.org/)
