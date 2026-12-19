# U.T. 2 — React básico

*Una guía muy práctica: aprende haciendo*

**LND (Lenguajes de Marcas y Sistemas de Gestión de Información)** · 1.º DAM

*Continuación de los apuntes de JavaScript básico.*

## Contenido

- [0. Antes de empezar](#0-antes-de-empezar)
    - [0.1. Preparación del entorno](#01-preparación-del-entorno)
    - [0.2. Guía de estilos](#02-guía-de-estilos)
- [1. Tu primer componente: React, JSX y props](#1-tu-primer-componente-react-jsx-y-props)
    - [1.1. ¿Qué es React?](#11-qué-es-react)
    - [1.2. ¿Qué es JSX?](#12-qué-es-jsx)
    - [1.3. Un ejemplo sencillo: tu primer componente](#13-un-ejemplo-sencillo-tu-primer-componente)
- [2. Estado y eventos en React](#2-estado-y-eventos-en-react)
    - [2.1. ¿Qué es el estado de un componente?](#21-qué-es-el-estado-de-un-componente)
    - [2.2. Eventos en React](#22-eventos-en-react)
    - [2.3. Un ejemplo de estado y eventos: cambiar estilos al hacer clic](#23-un-ejemplo-de-estado-y-eventos-cambiar-estilos-al-hacer-clic)
- [3. Manejo y validación sencilla de formularios](#3-manejo-y-validación-sencilla-de-formularios)
    - [3.1. ¿Qué es un formulario controlado?](#31-qué-es-un-formulario-controlado)
    - [3.2. Un ejemplo sencillo de validación de formularios](#32-un-ejemplo-sencillo-de-validación-de-formularios)
- [4. Colecciones de datos: arrays de objetos y métodos de búsqueda](#4-colecciones-de-datos-arrays-de-objetos-y-métodos-de-búsqueda)
    - [4.1. Recordamos JSON y los arrays de objetos](#41-recordamos-json-y-los-arrays-de-objetos)
    - [4.2. Métodos para trabajar con arrays en React](#42-métodos-para-trabajar-con-arrays-en-react)
    - [4.3. Mostrar y filtrar una lista de objetos](#43-mostrar-y-filtrar-una-lista-de-objetos)
    - [4.4. Un ejemplo de operaciones CRUD en memoria](#44-un-ejemplo-de-operaciones-crud-en-memoria)
- [5. Persistencia con localStorage](#5-persistencia-con-localstorage)
    - [5.1. ¿Qué es localStorage?](#51-qué-es-localstorage)
    - [5.2. JSON.stringify() y JSON.parse()](#52-jsonstringify-y-jsonparse)
    - [5.3. ¿Qué es useEffect()?](#53-qué-es-useeffect)
    - [5.4. Un ejemplo de persistencia del inventario](#54-un-ejemplo-de-persistencia-del-inventario)
- [6. Módulos ESM y componentes reutilizables](#6-módulos-esm-y-componentes-reutilizables)
    - [6.1. ¿Por qué dividir la aplicación en componentes?](#61-por-qué-dividir-la-aplicación-en-componentes)
    - [6.2. Un ejemplo con varios módulos y componentes](#62-un-ejemplo-con-varios-módulos-y-componentes)
- [7. Comprueba lo aprendido](#7-comprueba-lo-aprendido)
    - [7.1. Equivalencias entre JavaScript y React](#71-equivalencias-entre-javascript-y-react)
    - [7.2. Actividad de ampliación](#72-actividad-de-ampliación)
    - [7.3. Lista de comprobación](#73-lista-de-comprobación)
- [Referencias](#referencias)

## 0. Antes de empezar

Este tema continúa los apuntes de **JavaScript básico**. Vamos a resolver problemas parecidos, pero esta vez utilizando React. Trabajaremos con el mismo ejemplo: un pequeño taller de bicicletas.

Al terminar sabrás:

- Crear componentes reutilizables con JSX y pasarles datos mediante propiedades (*props*).
- Utilizar el estado de React y responder a eventos sin modificar manualmente el DOM.
- Capturar datos de un formulario, validarlos y mostrar mensajes al usuario.
- Gestionar un inventario mediante arrays de objetos: crear, buscar, actualizar y eliminar registros (CRUD).
- Guardar y recuperar el inventario en `localStorage`, de modo que no se pierda al recargar la página.
- Dividir el código en componentes y módulos.

### 0.1. Preparación del entorno

Necesitarás tener instalado:

- Node.js en una versión LTS compatible con Vite (preferiblemente 22.12 o posterior, o la versión que indique Vite).
- Visual Studio Code.
- Un navegador moderno, por ejemplo Chrome o Firefox.

Abre una terminal y comprueba que tienes Node.js y npm:

```bash
node -v
npm -v
```

Vamos a utilizar **Vite** para crear y ejecutar el proyecto. Es una herramienta de desarrollo que se encarga, entre otras cosas, de transformar JSX y actualizar el navegador cuando modificamos el código.

Crea el proyecto:

```bash
npm create vite@latest basic-react-exercise -- --template react
cd basic-react-exercise
npm install
npm run dev
```

Si aparece alguna pregunta durante la instalación, sigue las indicaciones. Abre en el navegador la URL que aparece en la terminal (habitualmente `http://localhost:5173`). Mantén la terminal abierta mientras haces los ejercicios.

> **MUY IMPORTANTE:** En Visual Studio Code abre la carpeta completa `basic-react-exercise`, no los ficheros aisladamente. No abras `index.html` con doble clic ni uses Live Server en lugar de Vite: los archivos JSX necesitan el entorno de desarrollo.

Si tienes el ZIP que acompaña a estos apuntes, puedes saltarte el comando `npm create vite`: descomprime el ZIP, abre la carpeta `basic-react-exercise`, ejecuta `npm install` y después `npm run dev`. El proyecto ya contiene todos los ejercicios.

### 0.2. Guía de estilos

Seguiremos las mismas normas que en los temas anteriores:

- Lo que ve el usuario está en español.
- Lo que trabaja el equipo de desarrollo está en inglés, incluidos nombres de variables, funciones, propiedades, clases CSS, archivos y comentarios.
    - En estos ejemplos encontrarás comentarios en español para facilitar el aprendizaje.
- Componentes de React: `PascalCase` (por ejemplo, `BikeForm`).
- Variables, funciones y propiedades: `camelCase` (por ejemplo, `bikeCollection`, `handleSubmit`).
- Constantes fijas: `SNAKE_CASE` en mayúsculas (por ejemplo, `STORAGE_KEY`). Es la convención pedagógica de clase, no una obligación del lenguaje.
- Estilos CSS (`className`, `id`) y nombres propios de ficheros: `kebab-case` (por ejemplo, `bike-list.jsx`, `brand-input`). Conservaremos los ficheros convencionales `App.jsx` y `main.jsx` del proyecto.
- Usa sangría de cuatro espacios y la opción **Format Document** en Visual Studio Code.
- No utilices `alert()` para mostrar mensajes de un formulario. Muéstralos en la interfaz.

## 1. Tu primer componente: React, JSX y props

### 1.1. ¿Qué es React?

React es una biblioteca de JavaScript para construir interfaces de usuario a partir de **componentes**.

Un componente es una función que devuelve lo que queremos mostrar en pantalla. Cuando los datos cambian, React vuelve a ejecutar los componentes necesarios y actualiza el DOM.

En el tema anterior seleccionábamos un elemento con `document.getElementById()` y cambiábamos su contenido. Con React describiremos qué debe aparecer a partir de los datos.

```text
Datos → Componente → JSX → Interfaz en el navegador
          ↑
      Evento del usuario → cambio de estado
```

### 1.2. ¿Qué es JSX?

JSX permite escribir etiquetas parecidas a HTML dentro de JavaScript. No es HTML puro: Vite transforma JSX en código que React puede utilizar.

Por ejemplo:

```jsx
const workshopName = "Bicis Rápidas";
const availableBikes = 7;

const element = (
    <section>
        <h2>{workshopName}</h2>
        <p>Bicicletas preparadas: {availableBikes}</p>
    </section>
);
```

Observa lo siguiente:

- Las llaves `{}` permiten insertar expresiones de JavaScript.
- Los componentes llevan la primera letra en mayúscula: `<WorkshopHeader />`. Las etiquetas propias de HTML se escriben en minúscula.
- Si devolvemos varios elementos, los agruparemos en un elemento padre o un fragmento `<>...</>`.
- Las etiquetas deben cerrarse: `<input />`, `<img />`.
- En JSX utilizamos `className` en lugar de `class`, y `htmlFor` en lugar de `for`.
- Los nombres de eventos se escriben en camelCase: `onClick`, `onChange`, `onSubmit`.

| HTML | JSX |
| --- | --- |
| `<p class="message">Hola</p>` | `<p className="message">Hola</p>` |
| `<label for="name">Nombre</label>` | `<label htmlFor="name">Nombre</label>` |
| `<input id="name" type="text">` | `<input id="name" type="text" />` |
| Texto estático | Texto o expresiones entre llaves: `{workshopName}` |

### 1.3. Un ejemplo sencillo: tu primer componente

Vamos a trabajar con un proyecto único que contiene seis ejercicios independientes. Crea la carpeta `src/exercises` y utiliza la siguiente estructura inicial:

```text
basic-react-exercise/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── exercises/
        └── exercise-01.jsx
```

Copia el siguiente código en `index.html` (en la raíz):

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React básico — Taller de bicicletas</title>
</head>
<body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
</body>
</html>
```

Copia el siguiente código en `src/main.jsx`:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
```

El método `createRoot()` indica a React el elemento en el que debe montar la aplicación. En este caso se trata de la etiqueta `<div id="root"></div>`.

El componente `StrictMode` ayuda a detectar errores durante el desarrollo. Algunas funciones y efectos pueden ejecutarse más de una vez en ese modo para detectar problemas; en producción no se realizan esas comprobaciones adicionales.

Copia ahora el siguiente código en `src/App.jsx`:

```jsx
import Exercise from "./exercises/exercise-01.jsx";

export default function App() {
    return <Exercise />;
}
```

Crea el fichero `src/exercises/exercise-01.jsx`:

```jsx
function WorkshopHeader({ name }) {
    return <h2>{name}</h2>;
}

export default function Exercise01() {
    const WORKSHOP_NAME = "Bicis Rápidas";
    const availableBikes = 5 + 2;

    return (
        <main>
            <h1>Ejercicio 1</h1>
            <WorkshopHeader name={WORKSHOP_NAME} />
            <p>Bicicletas preparadas: {availableBikes}</p>
        </main>
    );
}
```

Por último, sustituye el contenido de `src/index.css` por estos estilos sencillos, que utilizaremos en todos los ejercicios:

```css
* {
    box-sizing: border-box;
}

body {
    font-family: system-ui, sans-serif;
    color: #17231d;
    background-color: #f5f7f5;
    margin: 0;
    line-height: 1.5;
}

main {
    max-width: 860px;
    margin: 32px auto;
    padding: 24px;
    background-color: white;
    border: 1px solid #d5ded8;
    border-radius: 12px;
}

h1 {
    margin-top: 0;
}

h2 {
    margin-top: 24px;
}

form {
    display: grid;
    gap: 8px;
    max-width: 420px;
}

input {
    font: inherit;
    padding: 8px 10px;
    border: 1px solid #82948a;
    border-radius: 5px;
    min-width: 0;
}

button {
    font: inherit;
    cursor: pointer;
    padding: 8px 12px;
    border: 1px solid #1c5b40;
    color: #1c5b40;
    background-color: #f0f8f2;
    border-radius: 5px;
}

button:focus-visible,
input:focus-visible {
    outline: 3px solid #3885c6;
    outline-offset: 2px;
}

.button-group {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 8px;
}

.status-open,
.success {
    color: #14643c;
    font-weight: bold;
}

.status-closed,
.error {
    color: #a52b2b;
    font-weight: bold;
}

.error:empty,
.success:empty {
    margin: 0;
}

.bike-list {
    list-style: none;
    padding: 0;
}

.bike-list li {
    padding: 12px 0;
    border-bottom: 1px solid #d5ded8;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
}

.bike-list .button-group {
    margin-top: 0;
}

@media (max-width: 600px) {
    main {
        margin: 12px;
        padding: 16px;
    }
}
```

El resultado en el navegador es:

![Página del ejercicio 1: nombre del taller y número de bicicletas preparadas](imagenes/01-primer-componente.png)

En este ejemplo ten en cuenta que:

- `Exercise01` y `WorkshopHeader` son componentes.
- `WORKSHOP_NAME` es un valor constante y `availableBikes` es resultado de una expresión de JavaScript.
- Al escribir `<WorkshopHeader name={WORKSHOP_NAME} />` estamos pasando la propiedad `name` al componente.
- `function WorkshopHeader({ name })` recibe esa propiedad por desestructuración. Las *props* son los datos que recibe un componente de su padre y no deben modificarse dentro del componente.
- Con `export default` exportamos el componente para que otro fichero pueda importarlo.

> **Observa**
>
> Cambia el valor `5 + 2` por `5 + 5`, guarda el fichero y comprueba el resultado en el navegador. Prueba también a cambiar el nombre del taller.

## 2. Estado y eventos en React

### 2.1. ¿Qué es el estado de un componente?

El **estado** (*state*) es información que un componente necesita recordar entre renderizados y que puede cambiar a lo largo del tiempo.

Vamos a utilizar el hook `useState()`. Un hook es una función de React que permite utilizar características de la biblioteca dentro de un componente.

```jsx
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    function increment() {
        setCount(previous => previous + 1);
    }

    return (
        <button type="button" onClick={increment}>
            Pulsaciones: {count}
        </button>
    );
}
```

En la declaración:

```javascript
const [count, setCount] = useState(0);
```

- `count` contiene el valor del estado en el renderizado actual.
- `setCount` es la función que solicita a React actualizar dicho estado.
- `0` es el valor inicial.
- La forma `setCount(previous => previous + 1)` es adecuada cuando el nuevo valor depende del anterior.

> **IMPORTANTE:** No reasignes `count` ni modifiques directamente los objetos o arrays guardados en el estado. Utiliza su función de actualización. React calculará la siguiente interfaz con el nuevo estado. Si lees el estado justo después de llamar al setter, seguirás leyendo el valor de ese renderizado.

Los hooks como `useState` se llaman en el nivel superior del componente, no dentro de un `if`, un bucle o una función manejadora de eventos.

### 2.2. Eventos en React

Los eventos son muy similares a los que ya conoces de JavaScript, pero los declaramos directamente en JSX.

| JavaScript (DOM) | React (JSX) |
| --- | --- |
| `addEventListener("click", handleClick)` | `onClick={handleClick}` |
| `addEventListener("input", handleChange)` | `onChange={handleChange}` |
| `addEventListener("submit", handleSubmit)` | `onSubmit={handleSubmit}` |
| `addEventListener("keydown", handleKeyDown)` | `onKeyDown={handleKeyDown}` |
| `element.textContent = message` | `<p>{message}</p>` |

En el caso más habitual, pasamos la referencia a la función, sin ejecutarla:

```jsx
<button onClick={handleClick}>Cambiar estado</button>
```

Si queremos pasar parámetros:

```jsx
<button onClick={() => handleClick("bike-1")}>Editar</button>
```

No escribas `onClick={handleClick()}` cuando pretendes que la función se ejecute al pulsar el botón: esa expresión la ejecutaría durante el renderizado.

### 2.3. Un ejemplo de estado y eventos: cambiar estilos al hacer clic

Crea el fichero `src/exercises/exercise-02.jsx`:

```jsx
import { useState } from "react";

export default function Exercise02() {
    const [isOpen, setIsOpen] = useState(false);

    function toggleStatus() {
        setIsOpen(previous => !previous);
    }

    return (
        <main>
            <h1>Ejercicio 2</h1>
            <p className={isOpen ? "status-open" : "status-closed"}>
                Estado actual: Taller {isOpen ? "abierto" : "cerrado"}
            </p>
            <button type="button" onClick={toggleStatus}>
                Cambiar estado
            </button>
        </main>
    );
}
```

En `src/App.jsx` cambia únicamente la primera línea por:

```jsx
import Exercise from "./exercises/exercise-02.jsx";
```

Mantén el resto de `App.jsx` igual. A partir de ahora, cuando empecemos un ejercicio, cambiaremos esa línea para cargar el componente correspondiente.

El resultado inicial en el navegador:

![Estado inicial: taller cerrado, en rojo](imagenes/02-taller-cerrado.png)

Al pulsar el botón:

![El estado cambia a taller abierto y la clase CSS muestra el texto en verde](imagenes/03-taller-abierto.png)

Aspectos para aprender en este ejemplo:

- `isOpen` guarda un valor booleano. Al comenzar vale `false`.
- `setIsOpen(previous => !previous)` invierte el valor anterior.
- El operador ternario `condicion ? valorSiTrue : valorSiFalse` nos permite seleccionar tanto el texto como la clase CSS.
- En lugar de buscar el párrafo en el DOM y modificar `style`, React recibe el nuevo estado y actualiza la pantalla.

> **Observa y prueba**
>
> Pulsa el botón varias veces. Cambia las clases en CSS y comprueba que la lógica de JavaScript no necesita conocer los colores.

## 3. Manejo y validación sencilla de formularios

### 3.1. ¿Qué es un formulario controlado?

Un formulario permite a los usuarios introducir datos. Los elementos HTML mantienen su función en React: `<form>`, `<label>`, `<input>`, `<select>`, `<button>`, etc.

En un formulario **controlado**, el valor de un campo está vinculado al estado de React. Cuando escribimos en el campo, un evento actualiza el estado. El campo muestra el valor de ese estado.

```text
Usuario escribe
      ↓
onChange → setBrand(event.target.value)
      ↓
React actualiza brand
      ↓
<input value={brand} ... />
```

Por ejemplo, dentro de un componente:

```jsx
const [brand, setBrand] = useState("");

return (
    <>
        <label htmlFor="brand-input">Marca:</label>
        <input
            id="brand-input"
            type="text"
            value={brand}
            onChange={event => setBrand(event.target.value)}
        />
        <p>Has escrito: {brand}</p>
    </>
);
```

Fíjate en dos aspectos fundamentales:

- `value={brand}` hace que se muestre el valor del estado.
- `onChange` se ejecuta al cambiar el campo. Utilizamos `event.target.value` para recuperar el valor introducido. Incluso los inputs numéricos proporcionan habitualmente una cadena a través de `value`.

Si utilizas `value` sin una función `onChange` que actualice el estado, el campo se comportará como un campo de solo lectura (salvo que declares expresamente esa intención).

En otros controles, dentro del mismo patrón:

| Elemento | Propiedad que refleja el estado | Dato que se obtiene del evento |
| --- | --- | --- |
| `input type="text"` | `value` | `event.target.value` |
| `input type="number"` | `value` | `event.target.value` |
| `select` | `value` | `event.target.value` |
| `input type="checkbox"` | `checked` | `event.target.checked` |
| `input type="radio"` | `checked` | `event.target.value` al seleccionar |

### 3.2. Un ejemplo sencillo de validación de formularios

Vamos a realizar el mismo ejercicio de validación de marcas de bicicletas que vimos en JavaScript básico.

Crea el fichero `src/exercises/exercise-03.jsx`:

```jsx
import { useState } from "react";

export default function Exercise03() {
    const [brand, setBrand] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    function handleChange(event) {
        setBrand(event.target.value);
        setError("");
        setMessage("");
    }

    function handleSubmit(event) {
        event.preventDefault();

        const enteredValue = brand.trim();

        if (enteredValue === "") {
            setError("El campo no puede estar vacío.");
            setMessage("");
            return;
        }

        setError("");
        setMessage("Marca válida registrada: " + enteredValue);
        setBrand("");
    }

    return (
        <main>
            <h1>Ejercicio 3</h1>
            <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="brand-input">Marca de bicicleta:</label>
                <input
                    type="text"
                    id="brand-input"
                    name="brand"
                    value={brand}
                    onChange={handleChange}
                    placeholder="Ej: Orbea"
                    required
                    aria-invalid={error !== ""}
                    aria-describedby="error-message"
                />
                <button type="submit">Validar</button>
                <p id="error-message" className="error" role="alert">
                    {error}
                </p>
                <p className="success" role="status">{message}</p>
            </form>
        </main>
    );
}
```

Cambia la primera línea de `src/App.jsx` por:

```jsx
import Exercise from "./exercises/exercise-03.jsx";
```

Cuando pulsamos Validar sin introducir ningún dato:

![Ejercicio 3: mensaje de validación al intentar enviar un campo vacío](imagenes/04-formulario-error.png)

Al introducir una marca válida:

![Ejercicio 3: mensaje verde de confirmación, sin alert y con el campo limpio](imagenes/05-formulario-valido.png)

**Aspectos importantes del código:**

- `onSubmit={handleSubmit}` es el evento que manejamos al enviar el formulario.
- `event.preventDefault()` evita su envío tradicional y la consiguiente navegación o recarga.
- `noValidate` desactiva la validación automática del navegador para que podamos practicar nuestra validación con JavaScript. `required` sigue indicando qué campo es obligatorio.
- `trim()` descarta los espacios al principio y al final. No cambia la cadena original.
- `setError()` actualiza el mensaje de error y `setMessage()` el de éxito. React los muestra en los elementos `<p>`.
- `setBrand("")` vacía el campo controlado.
- `role="alert"` y `role="status"` ayudan a anunciar los mensajes cuando aparecen.

> **MUY IMPORTANTE:** La validación en el navegador mejora la experiencia de usuario, pero si más adelante enviamos datos a un servidor, este también deberá validarlos.

> **Observa y prueba**
>
> Introduce solo espacios y comprueba que no se consideran una marca válida. Después introduce «Orbea» y comprueba que el dato se acepta. Prueba también a enviar el formulario pulsando Intro.

## 4. Colecciones de datos: arrays de objetos y métodos de búsqueda

### 4.1. Recordamos JSON y los arrays de objetos

JSON (JavaScript Object Notation) es un formato de texto para intercambiar o almacenar datos. Como vimos en JavaScript, un objeto y su representación JSON no son exactamente lo mismo.

Ejemplo de una bicicleta representada en formato JSON:

```json
{
    "id": "bike-1",
    "brand": "Orbea",
    "model": "Alma",
    "price": 850
}
```

En JavaScript, un array con dos objetos equivalentes sería:

```javascript
const bikes = [
    { id: "bike-1", brand: "Orbea", model: "Alma", price: 850 },
    { id: "bike-2", brand: "Trek", model: "Marlin", price: 650 }
];
```

En React, podemos almacenar ese array en el estado:

```jsx
const [bikes, setBikes] = useState([
    { id: "bike-1", brand: "Orbea", model: "Alma", price: 850 },
    { id: "bike-2", brand: "Trek", model: "Marlin", price: 650 }
]);
```

Cuando el estado cambia, React vuelve a calcular la lista que se mostrará en pantalla.

### 4.2. Métodos para trabajar con arrays en React

En JavaScript básico trabajamos con `push()`, `find()`, `map()` y `filter()`.

En React seguiremos utilizando arrays y objetos de JavaScript, pero respetando una norma: **el estado se trata como de solo lectura**. Para cambiarlo, creamos un nuevo array con los datos actualizados y utilizamos el setter.

**CREATE — El operador spread (`...`) en lugar de push()**

```javascript
const newBike = {
    id: crypto.randomUUID(),
    brand: "Specialized",
    model: "Rockhopper",
    price: 720
};

setBikes(previous => [...previous, newBike]);
```

El operador `...` copia los elementos del array anterior al nuevo array. A continuación se añade el nuevo objeto.

No hagas `bikes.push(newBike)` para modificar el estado: `push()` modifica el array original. Puedes utilizarlo en otros arrays temporales, pero no para mutar el estado de React.

**READ — El método find()**

```javascript
const foundBike = bikes.find(bike => bike.id === "bike-1");
console.log(foundBike);
```

Devuelve el primer elemento que cumple la condición o `undefined` si no existe.

**UPDATE — El método map()**

```javascript
setBikes(previous => previous.map(bike =>
    bike.id === "bike-1"
        ? { ...bike, price: 950 }
        : bike
));
```

`map()` crea un nuevo array. Para la bicicleta cuyo ID es `bike-1` creamos también un nuevo objeto, copiamos sus propiedades y sustituimos el precio. Las demás bicicletas quedan sin cambios.

**DELETE — El método filter()**

```javascript
setBikes(previous => previous.filter(bike => bike.id !== "bike-2"));
```

`filter()` devuelve otro array con todos los objetos que cumplen la condición. Aquí conservamos las bicicletas cuyo ID es distinto de `bike-2`.

| Operación CRUD | Método o expresión | ¿Modifica el array original? |
| --- | --- | --- |
| Crear (Create) | `[...previous, newBike]` | No |
| Leer (Read) | `find()` | No |
| Actualizar (Update) | `map()` + nuevo objeto | No |
| Eliminar (Delete) | `filter()` | No |

### 4.3. Mostrar y filtrar una lista de objetos

En React utilizamos `map()` también para generar etiquetas JSX a partir de un array:

```jsx
<ul>
    {bikes.map(bike => (
        <li key={bike.id}>
            {bike.brand} {bike.model} — {bike.price} €
        </li>
    ))}
</ul>
```

El atributo `key` permite a React identificar cada elemento de la lista cuando añadimos, modificamos o eliminamos objetos. Debe ser único entre los elementos de la misma lista y estable a lo largo del tiempo.

En esta colección usamos el ID de la bicicleta. No debemos utilizar el índice del array ni generar un ID nuevo cada vez que se renderiza una fila.

Para filtrar por marca podemos utilizar `filter()`:

```javascript
const visibleBikes = bikes.filter(bike =>
    bike.brand.toLowerCase().includes(search.trim().toLowerCase())
);
```

La lista filtrada se calcula a partir de `bikes` y `search`. No es necesario guardarla por separado en otro estado. Si `search` está vacío, se muestran todas las bicicletas.

### 4.4. Un ejemplo de operaciones CRUD en memoria

Crearemos un formulario para añadir o editar bicicletas, una lista para mostrar el inventario y un campo para buscar por marca. Cada fila tendrá botones para editar o eliminar.

Crea el fichero `src/exercises/exercise-04.jsx`:

```jsx
import { useState } from "react";

const INITIAL_BIKES = [
    { id: "bike-1", brand: "Orbea", model: "Alma", price: 850 },
    { id: "bike-2", brand: "Trek", model: "Marlin", price: 650 }
];

const EMPTY_FORM = { brand: "", model: "", price: "" };

export default function Exercise04() {
    const [bikes, setBikes] = useState(INITIAL_BIKES);
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        // Copiamos el objeto y cambiamos únicamente el campo editado.
        setFormData(previous => ({ ...previous, [name]: value }));
        setError("");
    }

    function resetForm() {
        setFormData(EMPTY_FORM);
        setEditingId(null);
        setError("");
    }

    function handleSubmit(event) {
        event.preventDefault();

        const brand = formData.brand.trim();
        const model = formData.model.trim();
        const price = Number(formData.price);

        if (brand === "" || model === "") {
            setError("Introduce la marca y el modelo.");
            return;
        }

        if (formData.price.trim() === "" || !Number.isFinite(price) || price <= 0) {
            setError("Introduce un precio mayor que cero.");
            return;
        }

        if (editingId === null) {
            // CREATE: creamos un objeto con un ID estable.
            const newBike = { id: crypto.randomUUID(), brand, model, price };
            setBikes(previous => [...previous, newBike]);
        } else {
            // UPDATE: map sustituye únicamente la bicicleta que estamos editando.
            setBikes(previous => previous.map(bike =>
                bike.id === editingId
                    ? { ...bike, brand, model, price }
                    : bike
            ));
        }

        resetForm();
    }

    function startEdit(targetId) {
        // READ: find devuelve el primer objeto cuyo ID coincide.
        const bike = bikes.find(bike => bike.id === targetId);

        if (!bike) {
            return;
        }

        setEditingId(bike.id);
        setFormData({
            brand: bike.brand,
            model: bike.model,
            price: String(bike.price)
        });
        setError("");
    }

    function removeBike(targetId) {
        // DELETE: filter conserva todos los objetos salvo el que queremos eliminar.
        setBikes(previous => previous.filter(bike => bike.id !== targetId));

        if (editingId === targetId) {
            resetForm();
        }
    }

    const visibleBikes = bikes.filter(bike =>
        bike.brand.toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <main>
            <h1>Ejercicio 4</h1>
            <form onSubmit={handleSubmit} noValidate>
                <h2>{editingId === null ? "Nueva bicicleta" : "Editar bicicleta"}</h2>
                <label htmlFor="brand-input">Marca:</label>
                <input id="brand-input" name="brand" type="text"
                    value={formData.brand} onChange={handleChange} required />

                <label htmlFor="model-input">Modelo:</label>
                <input id="model-input" name="model" type="text"
                    value={formData.model} onChange={handleChange} required />

                <label htmlFor="price-input">Precio (€):</label>
                <input id="price-input" name="price" type="number" step="any"
                    value={formData.price} onChange={handleChange} required />

                <div className="button-group">
                    <button type="submit">
                        {editingId === null ? "Añadir" : "Guardar cambios"}
                    </button>
                    {editingId !== null && (
                        <button type="button" onClick={resetForm}>Cancelar</button>
                    )}
                </div>

                <p className="error" role="alert">{error}</p>
            </form>

            <section>
                <h2>Inventario ({bikes.length})</h2>
                <label htmlFor="search-input">Buscar por marca: </label>
                <input id="search-input" type="search" value={search}
                    onChange={event => setSearch(event.target.value)} />

                {visibleBikes.length === 0 ? (
                    <p>No hay bicicletas que mostrar.</p>
                ) : (
                    <ul className="bike-list">
                        {visibleBikes.map(bike => (
                            <li key={bike.id}>
                                <span>{bike.brand} {bike.model} — {bike.price.toFixed(2)} €</span>
                                <div className="button-group">
                                    <button type="button" onClick={() => startEdit(bike.id)}>
                                        Editar
                                    </button>
                                    <button type="button" onClick={() => removeBike(bike.id)}>
                                        Eliminar
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    );
}
```

Cambia la primera línea de `src/App.jsx` por:

```jsx
import Exercise from "./exercises/exercise-04.jsx";
```

El resultado, después de añadir una bicicleta:

![Inventario con tres bicicletas, tras añadir Specialized Rockhopper por 720 euros](imagenes/06-inventario-alta.png)

Cuando hacemos clic en Editar sobre una bicicleta, el formulario recupera sus datos:

![Formulario en modo edición de la bicicleta Orbea Alma, con nuevo precio de 950 euros preparado para guardar](imagenes/07-editar-bicicleta.png)

Si escribimos «trek» en el campo de búsqueda, solo se muestra la bicicleta que coincide:

![Inventario filtrado por marca Trek](imagenes/08-buscar-bicicleta.png)

**Aspectos para aprender en este ejemplo:**

- El estado `bikes` contiene el array completo y `formData` un objeto con los valores que se están escribiendo.
- `const { name, value } = event.target` obtiene el nombre y el valor del campo modificado. El nombre del input coincide con la propiedad de `formData`.
- `{ ...previous, [name]: value }` crea un nuevo objeto copiando las propiedades anteriores y cambiando solo la propiedad cuyo nombre procede del input.
- `Number()` convierte la cadena del precio a un número. Verificamos que sea un número finito y mayor que cero antes de guardar. El estado del formulario conserva una cadena; los objetos del inventario almacenan un número.
- `editingId` indica qué bicicleta está en edición. Si vale `null`, el formulario está en modo alta.
- `find()` recupera el registro que vamos a editar; `map()` modifica ese registro sin mutar el array original; `filter()` permite buscar y eliminar.
- `crypto.randomUUID()` genera un ID para las nuevas bicicletas (disponible en un contexto seguro, como localhost o HTTPS). Se genera una sola vez en el evento de alta, no al renderizar.
- Los botones Editar y Eliminar tienen `type="button"` para que no envíen accidentalmente un formulario.
- `toFixed(2)` presenta el precio con dos decimales. En una aplicación real podríamos utilizar `Intl.NumberFormat` para aplicar el formato monetario local.

> **Observa y prueba**
>
> 1. Intenta añadir una bicicleta sin marca.
> 2. Introduce un precio igual a cero o negativo y comprueba el mensaje.
> 3. Añade «Specialized», «Rockhopper», 720.
> 4. Edita el precio de «Orbea Alma» y pon 950.
> 5. Busca «trek» y después borra el texto de búsqueda.
> 6. Elimina la bicicleta Trek.
> 7. Recarga la página. ¿Qué ha ocurrido con los datos?
>
> Este ejercicio solo guarda el inventario en memoria. Al recargar se vuelve a crear el estado inicial. Lo solucionaremos en el siguiente apartado.

## 5. Persistencia con localStorage

### 5.1. ¿Qué es localStorage?

`localStorage` es una característica de los navegadores que permite almacenar datos de texto vinculados a un origen (protocolo, dominio y puerto).

Los datos suelen mantenerse aunque recarguemos la página o cerremos y volvamos a abrir el navegador.

Recordemos los métodos principales:

```javascript
localStorage.setItem("user", "Ana");

const user = localStorage.getItem("user");
console.log(user); // "Ana"

localStorage.removeItem("user");
```

- `setItem(key, value)` guarda una cadena asociada a una clave.
- `getItem(key)` recupera la cadena o devuelve `null` si la clave no existe.
- `removeItem(key)` elimina una clave concreta.

> **IMPORTANTE:** No guardes contraseñas, secretos ni información sensible en localStorage. Es almacenamiento del navegador, no una base de datos de servidor ni un mecanismo seguro de autenticación.

### 5.2. JSON.stringify() y JSON.parse()

El inventario es un array de objetos de JavaScript. Como localStorage guarda texto, lo convertiremos a una cadena JSON al guardar y lo reconstruiremos al recuperar.

```javascript
const bikes = [
    { id: "bike-1", brand: "Orbea", model: "Alma", price: 850 }
];

// JavaScript → texto JSON
const serializedData = JSON.stringify(bikes);
localStorage.setItem("example-bikes", serializedData);

// Texto JSON → JavaScript
const rawData = localStorage.getItem("example-bikes");

const recoveredBikes = rawData === null ? [] : JSON.parse(rawData);
console.log(recoveredBikes);
```

| Operación | Método |
| --- | --- |
| Convertir array de objetos a texto JSON | `JSON.stringify(bikes)` |
| Guardar texto | `localStorage.setItem(STORAGE_KEY, serializedData)` |
| Recuperar texto | `localStorage.getItem(STORAGE_KEY)` |
| Convertir texto JSON en array de objetos | `JSON.parse(rawData)` |

La cadena guardada debe contener JSON válido. Si el usuario borra o modifica los datos, es posible que no exista la clave o que `JSON.parse()` lance una excepción. Usaremos `try/catch` para tratar esos errores.

### 5.3. ¿Qué es useEffect()?

`useEffect()` es un hook que permite sincronizar un componente con un sistema externo a React, por ejemplo, el almacenamiento del navegador. Lo importamos desde React del mismo modo que `useState()`.

En nuestro caso:

```jsx
useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bikes));
}, [bikes]);
```

El efecto se ejecuta después de montar el componente y, posteriormente, cuando cambia la referencia del estado `bikes` de la que depende. No es necesario guardar por separado en cada función de alta, edición o eliminación.

Recuerda que en desarrollo, con `StrictMode`, React puede ejecutar el efecto una vez adicional al montar el componente. Guardar la misma colección varias veces en la misma clave no duplica los registros: `setItem` sustituye el valor.

> **MUY IMPORTANTE:** No guardes los datos al ejecutar directamente el cuerpo del componente. Tampoco uses un efecto para calcular la lista filtrada: esa lista se puede calcular en el propio renderizado. Aquí utilizamos un efecto porque necesitamos sincronizarnos con una API externa.

### 5.4. Un ejemplo de persistencia del inventario

Vamos a adaptar **el ejercicio 4**. Así no tendremos que repetir toda la lógica CRUD.

Copia `src/exercises/exercise-04.jsx` en un nuevo fichero llamado `src/exercises/exercise-05.jsx`.

**Paso 1.** Cambia la importación inicial:

```jsx
import { useEffect, useState } from "react";
```

**Paso 2.** Sustituye la declaración de `INITIAL_BIKES` del ejercicio 4 por este bloque. Deja `EMPTY_FORM` tal y como está después del bloque.

```javascript
const STORAGE_KEY = "lnd-react-exercise-05-bikes";

const INITIAL_BIKES = [
    { id: "bike-1", brand: "Orbea", model: "Alma", price: 850 },
    { id: "bike-2", brand: "Trek", model: "Marlin", price: 650 }
];

function isBike(bike) {
    return bike !== null &&
        typeof bike === "object" &&
        typeof bike.id === "string" &&
        typeof bike.brand === "string" &&
        typeof bike.model === "string" &&
        Number.isFinite(bike.price) &&
        bike.price > 0;
}

function loadBikes() {
    try {
        const rawData = localStorage.getItem(STORAGE_KEY);

        if (rawData === null) {
            return INITIAL_BIKES;
        }

        const parsedData = JSON.parse(rawData);

        if (Array.isArray(parsedData) && parsedData.every(isBike)) {
            return parsedData;
        }

        console.warn("El inventario guardado no es válido.");
    } catch (error) {
        console.warn("No se pudo recuperar el inventario:", error);
    }

    return INITIAL_BIKES;
}

function saveBikes(bikes) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bikes));
    } catch (error) {
        console.warn("No se pudo guardar el inventario:", error);
    }
}
```

La función `isBike()` comprueba la estructura mínima de cada objeto recuperado. Las funciones `loadBikes()` y `saveBikes()` encapsulan la lectura y la escritura.

Si no hay datos, si el JSON está dañado o si la estructura no es válida, usamos la colección inicial. Al guardarse el estado válido, se reemplazará el dato defectuoso.

Si el navegador no permite utilizar localStorage (por ejemplo, por configuración de privacidad o falta de espacio), registramos un aviso en la consola; la aplicación puede seguir funcionando en memoria.

**Paso 3.** Cambia el nombre del componente a `Exercise05`, y esta declaración del estado:

```jsx
const [bikes, setBikes] = useState(INITIAL_BIKES);
```

por esta:

```jsx
const [bikes, setBikes] = useState(loadBikes);
```

Es importante pasar `loadBikes` **sin paréntesis**. React la usará como función inicializadora para recuperar los datos al inicializar el estado. No estamos creando primero un array vacío para recuperarlo más tarde.

**Paso 4.** Después de las declaraciones de estado, añade el efecto:

```jsx
useEffect(() => {
    saveBikes(bikes);
}, [bikes]);
```

**Paso 5.** Cambia el encabezado del ejercicio a `<h1>Ejercicio 5</h1>` y deja el resto del código del ejercicio 4 tal y como está.

En `src/App.jsx` selecciona el nuevo ejercicio:

```jsx
import Exercise from "./exercises/exercise-05.jsx";
```

El fichero `src/exercises/exercise-05.jsx` completo está también incluido en el ZIP.

Cuando añado una bicicleta BH y recargo la página, sigue apareciendo en el inventario:

![Ejercicio 5: después de recargar la página permanece la bicicleta BH añadida](imagenes/09-localstorage-recarga.png)

**Observa en las herramientas del navegador:**

1. Pulsa **F12**.
2. En Chrome, abre la pestaña **Application** (*Aplicación*); en Firefox utiliza **Storage** (*Almacenamiento*).
3. Busca **Local Storage** y selecciona el origen de Vite (por ejemplo, `http://localhost:5173`).
4. Localiza la clave `lnd-react-exercise-05-bikes`. Comprueba que su valor es el texto JSON con el inventario.
5. Añade, modifica o elimina una bicicleta y observa cómo cambia el valor.
6. Recarga la página y comprueba que los cambios siguen ahí.

> **Observa y prueba**
>
> - Elimina todas las bicicletas y recarga. Debes seguir viendo cero bicicletas: `[]` es un array válido, no equivale a que la clave no exista.
> - Elimina solo la clave `lnd-react-exercise-05-bikes` desde las herramientas del navegador y recarga. Deberían volver las dos bicicletas iniciales.
> - Si cambias de puerto, dominio, protocolo o navegador, puede que no encuentres los datos guardados. LocalStorage es específico del origen y del navegador.

## 6. Módulos ESM y componentes reutilizables

### 6.1. ¿Por qué dividir la aplicación en componentes?

En JavaScript básico aprendimos a utilizar módulos ESM con `import` y `export`. Los componentes de React se pueden organizar de la misma manera.

Hasta ahora todo el ejercicio está en un fichero. Vamos a separar el formulario, el listado y el almacenamiento, manteniendo el estado principal en el componente padre.

```text
Exercise06 (estado y lógica CRUD)
    │
    ├── BikeForm (formulario)
    │     ↑ props: datos, modo edición y mensaje de error
    │     ↓ eventos: onChange, onSubmit, onCancel
    │
    ├── BikeList (listado)
    │     ↑ props: bicicletas filtradas, búsqueda y total
    │     ↓ eventos: onSearch, onEdit, onRemove
    │
    └── storage.js (loadBikes y saveBikes)
          ↕ localStorage
```

Los datos bajan del componente padre a los hijos mediante props. Los hijos comunican las acciones del usuario llamando a las funciones que han recibido por props.

Por ejemplo:

```jsx
function BikeRow({ bike, onRemove }) {
    return (
        <li>
            {bike.brand} {bike.model}
            <button type="button" onClick={() => onRemove(bike.id)}>
                Eliminar
            </button>
        </li>
    );
}
```

En el padre:

```jsx
<BikeRow bike={bike} onRemove={removeBike} />
```

La propiedad `onRemove` contiene la función `removeBike` definida por el padre. El hijo no modifica la colección directamente.

### 6.2. Un ejemplo con varios módulos y componentes

Crea una carpeta `src/exercises/exercise-06` para organizar el último ejercicio.

```text
src/
├── App.jsx
├── main.jsx
├── index.css
└── exercises/
    ├── exercise-01.jsx
    ├── exercise-02.jsx
    ├── exercise-03.jsx
    ├── exercise-04.jsx
    ├── exercise-05.jsx
    └── exercise-06/
        ├── exercise-06.jsx
        ├── bike-form.jsx
        ├── bike-list.jsx
        └── storage.js
```

**Crea `src/exercises/exercise-06/storage.js`:**

```javascript
const STORAGE_KEY = "lnd-react-exercise-06-bikes";

const INITIAL_BIKES = [
    { id: "bike-1", brand: "Orbea", model: "Alma", price: 850 },
    { id: "bike-2", brand: "Trek", model: "Marlin", price: 650 }
];

function isBike(bike) {
    return bike !== null &&
        typeof bike === "object" &&
        typeof bike.id === "string" &&
        typeof bike.brand === "string" &&
        typeof bike.model === "string" &&
        Number.isFinite(bike.price) &&
        bike.price > 0;
}

export function loadBikes() {
    try {
        const rawData = localStorage.getItem(STORAGE_KEY);

        if (rawData === null) {
            return INITIAL_BIKES;
        }

        const parsedData = JSON.parse(rawData);

        if (Array.isArray(parsedData) && parsedData.every(isBike)) {
            return parsedData;
        }

        console.warn("El inventario guardado no es válido.");
    } catch (error) {
        console.warn("No se pudo recuperar el inventario:", error);
    }

    return INITIAL_BIKES;
}

export function saveBikes(bikes) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bikes));
    } catch (error) {
        console.warn("No se pudo guardar el inventario:", error);
    }
}
```

Hemos cambiado la clave de almacenamiento a `lnd-react-exercise-06-bikes` para que podamos probar este ejercicio sin modificar los datos del ejercicio 5. También hemos utilizado `export` en las funciones `loadBikes` y `saveBikes` para poder importarlas por nombre.

**Crea `src/exercises/exercise-06/bike-form.jsx`:**

```jsx
export default function BikeForm({
    formData, editingId, error, onChange, onSubmit, onCancel
}) {
    return (
        <form onSubmit={onSubmit} noValidate>
            <h2>{editingId === null ? "Nueva bicicleta" : "Editar bicicleta"}</h2>
            <label htmlFor="brand-input">Marca:</label>
            <input id="brand-input" name="brand" type="text"
                value={formData.brand} onChange={onChange} required />

            <label htmlFor="model-input">Modelo:</label>
            <input id="model-input" name="model" type="text"
                value={formData.model} onChange={onChange} required />

            <label htmlFor="price-input">Precio (€):</label>
            <input id="price-input" name="price" type="number" step="any"
                value={formData.price} onChange={onChange} required />

            <div className="button-group">
                <button type="submit">
                    {editingId === null ? "Añadir" : "Guardar cambios"}
                </button>
                {editingId !== null && (
                    <button type="button" onClick={onCancel}>Cancelar</button>
                )}
            </div>

            <p className="error" role="alert">{error}</p>
        </form>
    );
}
```

Este componente recibe los datos, el ID en edición, el error y las funciones de eventos. No almacena los datos del inventario: solo presenta el formulario y comunica los cambios al padre.

**Crea `src/exercises/exercise-06/bike-list.jsx`:**

```jsx
export default function BikeList({
    bikes, total, search, onSearch, onEdit, onRemove
}) {
    return (
        <section>
            <h2>Inventario ({total})</h2>
            <label htmlFor="search-input">Buscar por marca: </label>
            <input id="search-input" type="search" value={search}
                onChange={event => onSearch(event.target.value)} />

            {bikes.length === 0 ? (
                <p>No hay bicicletas que mostrar.</p>
            ) : (
                <ul className="bike-list">
                    {bikes.map(bike => (
                        <li key={bike.id}>
                            <span>{bike.brand} {bike.model} — {bike.price.toFixed(2)} €</span>
                            <div className="button-group">
                                <button type="button" onClick={() => onEdit(bike.id)}>
                                    Editar
                                </button>
                                <button type="button" onClick={() => onRemove(bike.id)}>
                                    Eliminar
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
```

**Crea `src/exercises/exercise-06/exercise-06.jsx`:**

```jsx
import { useEffect, useState } from "react";
import BikeForm from "./bike-form.jsx";
import BikeList from "./bike-list.jsx";
import { loadBikes, saveBikes } from "./storage.js";

const EMPTY_FORM = { brand: "", model: "", price: "" };

export default function Exercise06() {
    const [bikes, setBikes] = useState(loadBikes);
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        saveBikes(bikes);
    }, [bikes]);

    function handleChange(event) {
        const { name, value } = event.target;

        // Copiamos el objeto y cambiamos únicamente el campo editado.
        setFormData(previous => ({ ...previous, [name]: value }));
        setError("");
    }

    function resetForm() {
        setFormData(EMPTY_FORM);
        setEditingId(null);
        setError("");
    }

    function handleSubmit(event) {
        event.preventDefault();

        const brand = formData.brand.trim();
        const model = formData.model.trim();
        const price = Number(formData.price);

        if (brand === "" || model === "") {
            setError("Introduce la marca y el modelo.");
            return;
        }

        if (formData.price.trim() === "" || !Number.isFinite(price) || price <= 0) {
            setError("Introduce un precio mayor que cero.");
            return;
        }

        if (editingId === null) {
            // CREATE: creamos un objeto con un ID estable.
            const newBike = { id: crypto.randomUUID(), brand, model, price };
            setBikes(previous => [...previous, newBike]);
        } else {
            // UPDATE: map sustituye únicamente la bicicleta que estamos editando.
            setBikes(previous => previous.map(bike =>
                bike.id === editingId
                    ? { ...bike, brand, model, price }
                    : bike
            ));
        }

        resetForm();
    }

    function startEdit(targetId) {
        // READ: find devuelve el primer objeto cuyo ID coincide.
        const bike = bikes.find(bike => bike.id === targetId);

        if (!bike) {
            return;
        }

        setEditingId(bike.id);
        setFormData({
            brand: bike.brand,
            model: bike.model,
            price: String(bike.price)
        });
        setError("");
    }

    function removeBike(targetId) {
        // DELETE: filter conserva todos los objetos salvo el que queremos eliminar.
        setBikes(previous => previous.filter(bike => bike.id !== targetId));

        if (editingId === targetId) {
            resetForm();
        }
    }

    const visibleBikes = bikes.filter(bike =>
        bike.brand.toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <main>
            <h1>Ejercicio 6</h1>
            <BikeForm
                formData={formData}
                editingId={editingId}
                error={error}
                onChange={handleChange}
                onSubmit={handleSubmit}
                onCancel={resetForm}
            />

            <BikeList
                bikes={visibleBikes}
                total={bikes.length}
                search={search}
                onSearch={setSearch}
                onEdit={startEdit}
                onRemove={removeBike}
            />
        </main>
    );
}
```

Por último, modifica la primera línea de `src/App.jsx`:

```jsx
import Exercise from "./exercises/exercise-06/exercise-06.jsx";
```

Resultado del proyecto modular después de añadir y editar una bicicleta y eliminar otra:

![Ejercicio 6: inventario modular funcionando con los componentes BikeForm y BikeList y los datos recuperados de localStorage](imagenes/10-proyecto-modular.png)

**Ten en cuenta los siguientes aspectos:**

- El estado de la colección está en `Exercise06`, que es el componente común a los dos hijos.
- `BikeForm` y `BikeList` se importan como exportaciones por defecto, sin llaves.
- `loadBikes` y `saveBikes` se importan por nombre, con llaves.
- Los hijos reciben props de solo lectura. Las funciones recibidas permiten solicitar cambios al padre.
- La persistencia se gestiona en el componente padre utilizando el hook `useEffect`, y la lógica que accede a localStorage está concentrada en `storage.js`.
- Solo hemos reorganizado el código: las operaciones CRUD y la validación funcionan igual que antes.

> **Observa y prueba**
>
> Añade una bicicleta, modifícala, elimínala y recarga el navegador. Comprueba que la información sigue siendo coherente. Después cambia el componente seleccionado en `App.jsx` al ejercicio 5 y comprueba que mantiene su propia colección.

## 7. Comprueba lo aprendido

### 7.1. Equivalencias entre JavaScript y React

| JavaScript básico | React básico |
| --- | --- |
| HTML estático | JSX devuelto por componentes |
| `document.getElementById()` para actualizar texto | Estado y expresiones en JSX |
| `addEventListener()` | Props de eventos: `onClick`, `onSubmit`, `onChange` |
| `input.value` | Estado y formulario controlado |
| `array.push()` | Nuevo array con spread + setter |
| `find()`, `map()`, `filter()` | Mismos métodos, respetando la inmutabilidad del estado |
| Modificar manualmente el listado | `map()` devuelve elementos JSX con `key` |
| `localStorage.setItem()/getItem()` | Mismos métodos, con inicializador de estado y `useEffect` |
| `import` y `export` | Módulos de utilidades y componentes |

### 7.2. Actividad de ampliación

Partiendo del ejercicio 6, añade un nuevo campo para el tipo de bicicleta (montaña, carretera o urbana) y realiza estas modificaciones:

1. Añade la propiedad `category` a cada objeto del inventario.
2. Crea un `<select>` controlado en el formulario. El texto visible de cada opción estará en español y sus valores internos en inglés.
3. Valida que el usuario haya seleccionado una categoría.
4. Muestra la categoría al lado del modelo de cada bicicleta.
5. Permite buscar por marca sin perder las categorías y editar todos los campos.
6. Comprueba que la categoría se conserva después de recargar.

Ten en cuenta que también hay que adaptar `EMPTY_FORM`, los datos iniciales, la función `startEdit()`, la función de alta/edición, `isBike()` y la presentación del listado. Para probar el nuevo esquema sin mezclar datos antiguos, usa una clave de localStorage distinta.

### 7.3. Lista de comprobación

- [ ] Sé crear un proyecto React con Vite y abrirlo en Visual Studio Code.
- [ ] Sé crear un componente JSX y pasarle props.
- [ ] Sé utilizar `useState` y manejar los eventos del usuario.
- [ ] Puedo construir y validar un formulario controlado sin `alert()`.
- [ ] Puedo añadir, buscar, modificar y eliminar objetos sin mutar el estado.
- [ ] Sé mostrar listas con `map()` y utilizar una `key` estable.
- [ ] Sé serializar y deserializar datos y conservarlos al recargar.
- [ ] Sé separar una aplicación en componentes y módulos.

## Referencias

- [React: Inicio rápido](https://react.dev/learn)
- [React: useState](https://react.dev/reference/react/useState)
- [React: input](https://react.dev/reference/react-dom/components/input)
- [React: Renderizar listas](https://react.dev/learn/rendering-lists)
- [React: Actualizar arrays en estado](https://react.dev/learn/updating-arrays-in-state)
- [React: useEffect](https://react.dev/reference/react/useEffect)
- [Vite: Primeros pasos](https://vite.dev/guide/)
- [MDN: Window.localStorage](https://developer.mozilla.org/es/docs/Web/API/Window/localStorage)
