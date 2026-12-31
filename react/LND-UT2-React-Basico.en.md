<p align="right">
  <a href="./LND-UT2-React-Basico.md" title="Español"><img src="../flags/es.svg" width="40" height="24" alt="Español"></a>
  <a href="./LND-UT2-React-Basico.en.md" title="English"><img src="../flags/gb.svg" width="40" height="24" alt="English"></a>
</p>

# Unit 4 — React Basics with JavaScript

*A hands-on guide to learning by doing*

## Contents

- [0. Getting started](#0-getting-started)
    - [0.1. Setting up your environment](#01-setting-up-your-environment)
    - [0.2. Style Guide](#02-style-guide)
- [1. Your first component: React, JSX and Props](#1-your-first-component-react-jsx-and-props)
    - [1.1. What is React?](#11-what-is-react)
    - [1.2. What is JSX?](#12-what-is-jsx)
    - [1.3. A simple example: your first component](#13-a-simple-example-your-first-component)
- [2. State and events in React](#2-state-and-events-in-react)
    - [2.1. What is component state?](#21-what-is-component-state)
    - [2.2. Events in React](#22-events-in-react)
    - [2.3. State and events in practice — changing styles on click](#23-state-and-events-in-practice--changing-styles-on-click)
- [3. Simple handling and validation of forms](#3-simple-handling-and-validation-of-forms)
    - [3.1. What is a controlled form?](#31-what-is-a-controlled-form)
    - [3.2. A simple example of validation of forms](#32-a-simple-example-of-validation-of-forms)
- [4. Data collection: object arrays and search methods](#4-data-collection-object-arrays-and-search-methods)
    - [4.1. Reviewing JSON and arrays of objects](#41-reviewing-json-and-arrays-of-objects)
    - [4.2. Methods to work with arrays in React](#42-methods-to-work-with-arrays-in-react)
    - [4.3. Show and filter a list of objects](#43-show-and-filter-a-list-of-objects)
    - [4.4. An example of CRUD operations in memory](#44-an-example-of-crud-operations-in-memory)
- [5. Persistence with localStorage](#5-persistence-with-localstorage)
    - [5.1. What is localStorage?](#51-what-is-localstorage)
    - [5.2. JSON.stringify() and JSON.parse()](#52-jsonstringify-and-jsonparse)
    - [5.3. What is useEffect()?](#53-what-is-useeffect)
    - [5.4. An example of inventory persistence](#54-an-example-of-inventory-persistence)
- [6. ESM modules and reusable components](#6-esm-modules-and-reusable-components)
    - [6.1. Why divide the application into components?](#61-why-divide-the-application-into-components)
    - [6.2. An example with several modules and components](#62-an-example-with-several-modules-and-components)
- [7. Check what you learned](#7-check-what-you-learned)
    - [7.1. Equivalence between JavaScript and React](#71-equivalence-between-javascript-and-react)
    - [7.2. Extension activity](#72-extension-activity)
    - [7.3. Checklist](#73-checklist)
- [References](#references)

## 0. Getting started

This unit builds on **JavaScript Basics**. We will solve similar problems using React, returning to our example of a small bicycle workshop.

By the end of this unit, you will be able to

- Create reusable JSX components and pass data to them through properties (*props*).
- Use React state and respond to events without manually changing the DOM.
- Capture data from a form, validate them and display messages to the user.
- Manage an inventory by arrays of objects: create, search, update and remove records (CRUD).
- Save and recover the inventory in `localStorage`, so that it is not lost when reloading the page.
- Divide the code into components and modules.

### 0.1. Setting up your environment

You will need to have installed:

- `Node.js` in a Vite-compatible LTS version (preferably 22.12 or later, or the Vite version).
- `Visual Studio Code`.
- A modern browser, for example `Chrome` or `Firefox`.

Open a terminal and check that you have Node.js and npm:

```bash
node -v
npm -v
```

We will use Vite to create and run the project. It is a development tool that is responsible, among other things, for transforming JSX and updating the browser when we modify the code.

Create the project:

```bash
npm create vite@latest basic-react-exercise -- --template react
cd basic-react-exercise
npm install
npm run dev
```

If any questions appear during installation, follow the directions. Open the URL in the browser that appears in the terminal (usually `http://localhost:5173`). Keep the terminal open while you do the exercises.

> **VERY IMPORTANT:** In Visual Studio Code opens the complete folder `basic-react-exercise`, not the files in isolation. Do not open `index.html` with double-click or use Live Server instead of Vite: JSX files need the development environment.

### 0.2. Style Guide

Follow the same conventions as in earlier units.

- Write user-facing text in Spanish.
- Use English for variable names, functions, properties, CSS classes, files and comments.
    - In these examples you will find comments in Spanish to facilitate learning.
- React components: `PascalCase` (e.g. `BikeForm`).
- Variables, functions and properties: `camelCase` (e.g. `bikeCollection`, `handleSubmit`).
- Fixed constants: `SNAKE_CASE` in capital letters (e.g. `STORAGE_KEY`). It is the class pedagogical convention, not an obligation of language.
- CSS Styles (`className`, `id`) and own file names: `kebab-case` (e.g. `bike-list.jsx`, `brand-input`). We will keep the project's conventional `App.jsx` and `main.jsx` files.
- Use four-space indentation and **Format Document** in Visual Studio Code.
- Do not use `alert()` to display messages from a form. Show them on the interface.

## 1. Your first component: React, JSX and Props

### 1.1. What is React?

React is a JavaScript library to build user interfaces from components.

A component is a function that returns what we want to display on screen. When the data change, React reruns the necessary components and updates the DOM.

In the above theme we selected an element with `document.getElementById()` and changed its content. With React we will describe what should appear from the data.

```text
Datos → Componente → JSX → Interfaz en el navegador
          ↑
      Evento del usuario → cambio de estado
```

### 1.2. What is JSX?

JSX allows you to write HTML-like tags within JavaScript. It is not pure HTML: Vite transforms JSX into code that React can use.

For example:

```jsx
const WORKSHOP_NAME = "Bicis Rápidas";
const AVAILABLE_BIKES = 7;

const element = (
    <section>
        <h2>{WORKSHOP_NAME}</h2>
        <p>Bicicletas preparadas: {AVAILABLE_BIKES}</p>
    </section>
);
```

Notes the following:

- Use curly braces `{}` to insert JavaScript expressions.
- The components carry the first letter in capital: `<WorkshopHeader />`. The own HTML tags are written in small.
- If we return several elements, we will group them into a parent element or a `<>...</>` fragment.
- The labels must be closed: `<input />`, `<img />`.
- In JSX we use `className` instead of `class`, and `htmlFor` instead of `for`.
- The event names are written in camelCase: `onClick`, `onChange`, `onSubmit`.

| HTML | JSX |
| --- | --- |
| `<p class="message">Hola</p>` | `<p className="message">Hola</p>` |
| `<label for="name">Nombre</label>` | `<label htmlFor="name">Nombre</label>` |
| `<input id="name" type="text">` | `<input id="name" type="text" />` |
| Static text | Text or expressions in braces, such as `{workshopName}` |

### 1.3. A simple example: your first component

We will work with a unique project that contains six independent exercises. Create the `src/exercises` folder and use the following initial structure:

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

Copy the following code in `index.html` (root):

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React Basics with JavaScript — Bicycle Workshop</title>
</head>
<body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
</body>
</html>
```

Copy the following code in `src/main.jsx`:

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

The `createRoot()` method indicates to React the element on which the application should be mounted. In this case it is the `<div id="root"></div>` tag.

The `StrictMode` component helps to detect errors during development. Some functions and effects can be performed more than once in this way to detect problems; these additional checks are not carried out in production.

Copy now the following code in `src/App.jsx`:

```jsx
import Exercise from "./exercises/exercise-01.jsx";

export default function App() {
    return <Exercise />;
}
```

Create file `src/exercises/exercise-01.jsx`:

```jsx
function WorkshopHeader({ name }) {
    return <h2>{name}</h2>;
}

export default function Exercise01() {
    const WORKSHOP_NAME = "Bicis Rápidas";
    const AVAILABLE_BIKES = 5 + 2;

    return (
        <main>
            <h1>Ejercicio 1</h1>
            <WorkshopHeader name={WORKSHOP_NAME} />
            <p>Bicicletas preparadas: {AVAILABLE_BIKES}</p>
        </main>
    );
}
```

Finally, replace the content of `src/index.css` with these simple styles, which we will use in all exercises:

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

The result in the browser is:

![Exercise page 1: workshop name and number of bicycles prepared](imagenes/01-primer-componente.png)

In this example, note that:

- `Exercise01` and `WorkshopHeader` are components.
- `WORKSHOP_NAME` is a constant value and `AVAILABLE_BIKES` is the result of an expression of JavaScript.
- When we write `<WorkshopHeader name={WORKSHOP_NAME} />` we are passing the property `name` to the component.
- `function WorkshopHeader({ name })` uses destructuring to read this property. A component receives *props* from its parent and must treat them as read-only.
- With `export default` we export the component so that another file can import it.

> **Take a closer look**
>
> Change the `5 + 2` value to `5 + 5`, save the file and check the result in the browser. Try also to change the name of the workshop.

## 2. State and events in React

### 2.1. What is component state?

**State** is information a component remembers between renders. It can change over time.

We will use the `useState()` Hook. Hooks are functions that let components use React features.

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

In the statement:

```javascript
const [count, setCount] = useState(0);
```

- `count` contains the state value in the current rendering.
- `setCount` is the function that requests React to update that state.
- `0` is the initial value.
- The `setCount(previous => previous + 1)` form is suitable when the new value depends on the previous one.

> **Important** — Never reassign `count` or mutate objects or arrays in state. Call the setter to request a new render. Reading state immediately after calling the setter still gives you the value from the current render.

Hooks like `useState` are called at the top level of the component, not within a `if`, a loop or an event-handling function.

### 2.2. Events in React

The events are very similar to those you already know of JavaScript, but we declare them directly on JSX.

| JavaScript (DOM) | React (JSX) |
| --- | --- |
| `addEventListener("click", handleClick)` | `onClick={handleClick}` |
| `addEventListener("input", handleChange)` | `onChange={handleChange}` |
| `addEventListener("submit", handleSubmit)` | `onSubmit={handleSubmit}` |
| `addEventListener("keydown", handleKeyDown)` | `onKeyDown={handleKeyDown}` |
| `element.textContent = message` | `<p>{message}</p>` |

In the most common case, we pass the reference to the function, without executing it:

```jsx
<button onClick={handleClick}>Cambiar estado</button>
```

If we want to pass parameters:

```jsx
<button onClick={() => handleClick("bike-1")}>Editar</button>
```

Do not write `onClick={handleClick()}` when you want the function to run when you press the button: that expression would run it during the rendering.

### 2.3. State and events in practice — changing styles on click

Create file `src/exercises/exercise-02.jsx`:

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

In `src/App.jsx`, only the first line is changed by:

```jsx
import Exercise from "./exercises/exercise-02.jsx";
```

Keep the rest of `App.jsx` equal. From now on, when we start an exercise, we will change that line to load the corresponding component.

The initial result in the browser:

![Initial state: closed workshop, in red](imagenes/02-taller-cerrado.png)

When pressing the button:

![The state changes to open workshop and the CSS class shows the text in green](imagenes/03-taller-abierto.png)

Aspects to learn in this example:

- `isOpen` holds a boolean value. At first it is worth `false`.
- `setIsOpen(previous => !previous)` invests the above value.
- The ternary operator `condicion ? valorSiTrue : valorSiFalse` allows us to select both text and CSS class.
- Instead of looking for the paragraph in the DOM and modifying `style`, React receives the new state and updates the screen.

> **Observe and experiment**
>
> Press the button several times. Change the classes in CSS and check that JavaScript logic does not need to know the colors.

## 3. Simple handling and validation of forms

### 3.1. What is a controlled form?

A form allows users to enter data. HTML elements maintain their function in React: `<form>`, `<label>`, `<input>`, `<select>`, `<button>`, etc.

In a controlled form, the value of a field is linked to the state of React. When we write in the field, an event updates the state. The field shows the value of that state.

```text
Usuario escribe
      ↓
onChange → setBrand(event.target.value)
      ↓
React actualiza brand
      ↓
<input value={brand} ... />
```

For example, within a component:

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

Look at two fundamental aspects:

- `value={brand}` shows the value of the state.
- `onChange` is run when changing the field. We use `event.target.value` to recover the added value. Even the numerical inputs usually provide a string through `value`.

If you use `value` without a `onChange` function that updates the state, the field will behave as a read-only field (unless you expressly state that intention).

In other controls, within the same pattern:

| Element | Property that reflects the state | Data to be obtained from the event |
| --- | --- | --- |
| `input type="text"` | `value` | `event.target.value` |
| `input type="number"` | `value` | `event.target.value` |
| `select` | `value` | `event.target.value` |
| `input type="checkbox"` | `checked` | `event.target.checked` |
| `input type="radio"` | `checked` | `event.target.value` when selecting |

### 3.2. A simple example of validation of forms

We will repeat the bicycle brand validation exercise from JavaScript Basics.

Create file `src/exercises/exercise-03.jsx`:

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

Change the first line of `src/App.jsx` to:

```jsx
import Exercise from "./exercises/exercise-03.jsx";
```

When we press Validar without entering any data:

![Exercise 3: validation message when trying to send an empty field](imagenes/04-formulario-error.png)

When introducing a valid brand:

![Exercise 3: green confirmation message, no alert and with clean field](imagenes/05-formulario-valido.png)

Important aspects of the code:

- `onSubmit={handleSubmit}` is the event we handle when sending the form.
- `event.preventDefault()` avoids its traditional shipping and the resulting navigation or relaying.
- `noValidate` disables automatic browser validation so that we can practice our JavaScript validation. `required` continues to indicate which field is required.
- `trim()` discards the spaces at the beginning and end. It does not change the original string.
- `setError()` updates the error message and `setMessage()` the success message. React them in the `<p>` elements.
- `setBrand("")` empties the controlled field.
- `role="alert"` and `role="status"` help to announce messages when they appear.

> **VERY IMPORTANT:** The validation in the browser improves the user experience, but if we send data to a server later, it will also have to validate them.

> **Observe and experiment**
>
> Enter only spaces and check that they are not considered a valid brand. Then enter the Orbea and check that the data is accepted. Try also to send the form by clicking Intro.

## 4. Data collection: object arrays and search methods

### 4.1. Reviewing JSON and arrays of objects

JSON (JavaScript Object Note) is a text format to exchange or store data. As we saw in JavaScript, an object and its JSON representation are not exactly the same.

Example of a bike represented in JSON format:

```json
{
    "id": "bike-1",
    "brand": "Orbea",
    "model": "Alma",
    "price": 850
}
```

In JavaScript, an array with two equivalent objects would be:

```javascript
const bikes = [
    { id: "bike-1", brand: "Orbea", model: "Alma", price: 850 },
    { id: "bike-2", brand: "Trek", model: "Marlin", price: 650 }
];
```

In React, we can store that array in the state:

```jsx
const [bikes, setBikes] = useState([
    { id: "bike-1", brand: "Orbea", model: "Alma", price: 850 },
    { id: "bike-2", brand: "Trek", model: "Marlin", price: 650 }
]);
```

When the state changes, React recalculates the list that will be displayed on screen.

### 4.2. Methods to work with arrays in React

In basic JavaScript we work with `push()`, `find()`, `map()` and `filter()`.

In React we will continue to use arrays and JavaScript objects, but respecting a standard: the state is about reading only. To change it, we create a new array with the updated data and use the setter.

CREATE) The operator spread (`...`) instead of push()

```javascript
const newBike = {
    id: crypto.randomUUID(),
    brand: "Specialized",
    model: "Rockhopper",
    price: 720
};

setBikes(previous => [...previous, newBike]);
```

The operator `...` copies the elements of the array prior to the new array. Next the new object is added.

Do not make `bikes.push(newBike)` to modify the state: `push()` modifies the original array. You can use it in other temporary arrays, but not to mutate the state of React.

READ - The find method()

```javascript
const foundBike = bikes.find(bike => bike.id === "bike-1");
console.log(foundBike);
```

Returns the first element that meets the condition or `undefined` if it does not exist.

UPDATE - The map method()

```javascript
setBikes(previous => previous.map(bike =>
    bike.id === "bike-1"
        ? { ...bike, price: 950 }
        : bike
));
```

`map()` creates a new array. For the bike whose ID is `bike-1` we also create a new object, copy its properties and replace the price. The other bicycles remain unchanged.

DELITE - The filter method()

```javascript
setBikes(previous => previous.filter(bike => bike.id !== "bike-2"));
```

`filter()` returns another array with all the objects that meet the condition. Here we keep the bicycles whose ID is different from `bike-2`.

| CRUD operation | Method or expression | Does it modify the original array? |
| --- | --- | --- |
| Create (Create) | `[...previous, newBike]` | No. |
| Read (Read) | `find()` | No. |
| Update (Update) | `map()` + new object | No. |
| Remove (Delete) | `filter()` | No. |

### 4.3. Show and filter a list of objects

In React we also use `map()` to generate JSX tags from an array:

```jsx
<ul>
    {bikes.map(bike => (
        <li key={bike.id}>
            {bike.brand} {bike.model} — {bike.price} €
        </li>
    ))}
</ul>
```

The `key` attribute allows React to identify each item on the list when we add, modify or remove objects. It must be unique among the elements on the same list and stable over time.

In this collection we use the bike ID. We should not use the array index or generate a new ID every time a row is rendezvous.

To filter by brand we can use `filter()`:

```javascript
const visibleBikes = bikes.filter(bike =>
    bike.brand.toLowerCase().includes(search.trim().toLowerCase())
);
```

The filtered list is calculated from `bikes` and `search`. It is not necessary to save it separately in another state. If `search` is empty, all bicycles are shown.

### 4.4. An example of CRUD operations in memory

We will create a form to add or edit bicycles, a list to display the inventory and a field to search for brand. Each row will have buttons to edit or delete.

Create file `src/exercises/exercise-04.jsx`:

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

Change the first line of `src/App.jsx` to:

```jsx
import Exercise from "./exercises/exercise-04.jsx";
```

The result, after adding a bike:

![Inventory with three bikes, after adding Specialized Rockhopper for 720 euros](imagenes/06-inventario-alta.png)

When we click Edit on a bike, the form recovers your data:

![Form in Orbea Alma bike editing mode, with new price of 950 euros prepared to save](imagenes/07-editar-bicicleta.png)

If we write "trek" on the search field, only the bike that matches is shown:

![Infiltered inventory by brand Trek](imagenes/08-buscar-bicicleta.png)

Aspects to learn in this example:

- The `bikes` state contains the complete array and `formData` an object with the values that are being written.
- `const { name, value } = event.target` gets the name and value of the modified field. The input name matches the property of `formData`.
- `{ ...previous, [name]: value }` creates a new object by copying the above properties and changing only the property whose name comes from the input.
- `Number()` converts the price string to a number. We check that it is a finite number and greater than zero before saving. The form state retains a string; the inventory objects store a number.
- `editingId` indicates which bike is in editing. If it is worth `null`, the form is in high mode.
- `find()` recovers the record we are going to edit; `map()` modifies that record without mutating the original array; `filter()` allows to search and remove.
- `crypto.randomUUID()` generates an ID for new bicycles (available in a safe context, such as localhost or HTTPS). It is generated only once in the high event, not when rendering.
- The Edit and Delete buttons have `type="button"` so they don't accidentally send a form.
- `toFixed(2)` presents the price with two decimals. In a real application we could use `Intl.NumberFormat` to apply the local monetary format.

> **Observe and experiment**
>
> 1. Try adding a bike without a brand.
> 2. Enter a price equal to zero or negative and check the message.
> 3. Add a Specialized Rockhopper priced at 720.
> 4. Edit the price of the Orbea Alma and put 950.
> 5. Search for “trek”, then clear the search field.
> 6. Delete the Trek bike.
> 7. Reload the page. What happened to the data?
>
> This exercise keeps the inventory in memory. Reloading the page restores the initial state. We will address this in the next exercise.

## 5. Persistence with localStorage

### 5.1. What is localStorage?

`localStorage` is a feature of browsers that allows to store text data linked to an origin (protocol, domain and port).

The data is usually maintained even if we reject the page or close and open the browser again.

Let us remember the main methods:

```javascript
localStorage.setItem("user", "Ana");

const user = localStorage.getItem("user");
console.log(user); // "Ana"

localStorage.removeItem("user");
```

- `setItem(key, value)` keeps a string associated with a key.
- `getItem(key)` recovers the string or returns `null` if the key does not exist.
- `removeItem(key)` eliminates a specific key.

> **IMPORTANT:** Do not save passwords, secrets or sensitive information in localStorage. It is browser storage, not a server database or a secure authentication mechanism.

### 5.2. JSON.stringify() and JSON.parse()

The inventory is an array of JavaScript objects. As localStorage saves text, we will convert it to a JSON string when saving and rebuild it when you recover.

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

| Operation | Method |
| --- | --- |
| Convert array of objects to JSON text | `JSON.stringify(bikes)` |
| Save Text | `localStorage.setItem(STORAGE_KEY, serializedData)` |
| Recover Text | `localStorage.getItem(STORAGE_KEY)` |
| Convert JSON text to array of objects | `JSON.parse(rawData)` |

The stored string must contain valid JSON. If someone deletes or edits the data, the key may be missing or `JSON.parse()` may throw an exception. We will handle errors with `try/catch`.

### 5.3. What is useEffect()?

`useEffect()` is a Hook that synchronises a component with an external system such as browser storage. Import it from React just like `useState()`.

In our case:

```jsx
useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bikes));
}, [bikes]);
```

The effect is run after mounting the component and, later, when the state reference `bikes` on which it depends changes. It is not necessary to save separately in each function of discharge, editing or removal.

In development, `StrictMode` may run the effect an extra time when the component mounts. Saving the same collection under the same key repeatedly does not duplicate records because `setItem` replaces the value.

> **VERY IMPORTANT:** Do not save the data when running the component body directly. Nor do you use an effect to calculate the filtered list: that list can be calculated in the rendering itself. Here we use an effect because we need to synchronize with an external API.

### 5.4. An example of inventory persistence

We will adapt exercise 4. So we will not have to repeat all the CRUD logic.

Copy `src/exercises/exercise-04.jsx` in a new file called `src/exercises/exercise-05.jsx`.

Step 1. Change the initial import:

```jsx
import { useEffect, useState } from "react";
```

Step 2. Replace the `INITIAL_BIKES` statement of exercise 4 with this block. Leave `EMPTY_FORM` as it is after the block.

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

The `isBike()` function checks the minimum structure of each recovered object. The `loadBikes()` and `saveBikes()` functions encapsulate reading and writing.

If there is no data, if the JSON is damaged or if the structure is not valid, we use the initial collection. When the valid state is saved, the defective data will be replaced.

If the browser does not allow to use localStorage (for example, by privacy settings or lack of space), we record a notice on the console; the application can continue to work in memory.

Step 3. Change the component name to `Exercise05`, and this state statement:

```jsx
const [bikes, setBikes] = useState(INITIAL_BIKES);
```

for this:

```jsx
const [bikes, setBikes] = useState(loadBikes);
```

It is important to pass `loadBikes` without parentheses. React will use it as an initializing function to recover the data when initializing the state. We are not first creating an empty array to recover it later.

Step 4. After state declarations, add the effect:

```jsx
useEffect(() => {
    saveBikes(bikes);
}, [bikes]);
```

Step 5. Change the header of the exercise to `<h1>Ejercicio 5</h1>` and leave the rest of the code of exercise 4 as it is.

In `src/App.jsx` select the new exercise:

```jsx
import Exercise from "./exercises/exercise-05.jsx";
```

The complete `src/exercises/exercise-05.jsx` file is also included in the ZIP.

When I add a BH bike and reload the page, it continues to appear in the inventory:

![Exercise 5: After reload the page remains the BH bike added](imagenes/09-localstorage-recarga.png)

Note in the browser tools:

1. Press F12.
2. In Chrome, open the **Application** tab. In Firefox, open **Storage**.
3. Search Local Storage and select the origin of Vite (e.g. `http://localhost:5173`).
4. Locates the key `lnd-react-exercise-05-bikes`. Check that its value is the JSON text with the inventory.
5. Add, modify or remove a bike and see how the value changes.
6. Reload the page and check that the changes are still there.

> **Observe and experiment**
>
> - Delete all the bikes and reload the page. You should still see zero bikes. An empty array (`[]`) is a valid value and differs from a missing key.
> - Delete only the `lnd-react-exercise-05-bikes` key in the browser developer tools and reload. The two original bikes should reappear.
> - If you change port, domain, protocol or browser, you may not find the saved data. LocalStorage is specific to the origin and browser.

## 6. ESM modules and reusable components

### 6.1. Why divide the application into components?

In basic JavaScript we learned to use ESM modules with `import` and `export`. React components can be organized in the same way.

So far all the exercise is in a file. We will separate the form, the listing and the storage, keeping the main state in the parent component.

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

The data descend from the parent component to the children by means of props. The children communicate the actions of the user by calling to the functions they have received by props.

For example:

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

In the parent:

```jsx
<BikeRow bike={bike} onRemove={removeBike} />
```

The `onRemove` property contains the function `removeBike` defined by the parent. The child does not modify the collection directly.

### 6.2. An example with several modules and components

Create a `src/exercises/exercise-06` folder to organize the last exercise.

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

Create `src/exercises/exercise-06/storage.js`:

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

We have changed the storage key to `lnd-react-exercise-06-bikes` so that we can test this exercise without changing the data from exercise 5. We have also used `export` in functions `loadBikes` and `saveBikes` to be able to import them by name.

Create `src/exercises/exercise-06/bike-form.jsx`:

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

This component receives the form data, the ID being edited, the error and the event handlers. It displays the form and reports changes to its parent, which manages the inventory.

Create `src/exercises/exercise-06/bike-list.jsx`:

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

Create `src/exercises/exercise-06/exercise-06.jsx`:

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

Finally, amend the first line of `src/App.jsx`:

```jsx
import Exercise from "./exercises/exercise-06/exercise-06.jsx";
```

Modular project result after adding and editing one bike and removing another:

![Exercise 6: modular inventory running with BikeForm and BikeList components and data recovered from localStorage](imagenes/10-proyecto-modular.png)

Take into account the following aspects:

- `Exercise06` is the common parent of both components and holds the collection in state.
- `BikeForm` and `BikeList` are default exports. Import them without braces.
- `loadBikes` and `saveBikes` are named exports. Import them with braces.
- Child components receive read-only props. They can call the functions passed as props to request changes from their parent.
- The parent component manages persistence with the `useEffect` Hook. The code that accesses localStorage lives in `storage.js`.
- We have only reorganized the code: CRUD operations and validation work the same as before.

> **Observe and experiment**
>
> Add a bike, modify it, remove it and reload the browser. Check that the information remains consistent. Then change the selected component in `App.jsx` to exercise 5 and check that it keeps its own collection.

## 7. Check what you learned

### 7.1. Equivalence between JavaScript and React

| Basic JavaScript | React with JavaScript |
| --- | --- |
| Static HTML | JSX returned by components |
| `document.getElementById()` to update text | State and expressions in JSX |
| `addEventListener()` | Event Props: `onClick`, `onSubmit`, `onChange` |
| `input.value` | Controlled state and form |
| `array.push()` | New array with spread + setter |
| `find()`, `map()`, `filter()` | Same methods, respecting the immutability of the state |
| Modify the list manually | `map()` returns JSX elements with `key` |
| `localStorage.setItem()/getItem()` | Same methods, with state initializer and `useEffect` |
| `import` and `export` | Utility modules and components |

### 7.2. Extension activity

Starting from exercise 6, add a new field for the type of bike (mountain, road or urban) and make these modifications:

1. Add the `category` property to each inventory object.
2. Create a `<select>` controlled form. The visible text of each option will be in Spanish and its internal values in English.
3. It is worth it that the user has selected a category.
4. It shows the category next to the model of each bike.
5. It allows you to search by brand without losing the categories and edit all the fields.
6. Check that the category is stored after reload.

Note that you also have to adapt `EMPTY_FORM`, the initial data, the `startEdit()` function, the add/edit function, `isBike()` and the listing presentation. To test the new scheme without mixing old data, use a different localStorage key.

### 7.3. Checklist

- [ ] I know how to create a React project with Vite and open it in Visual Studio Code.
- [ ] I know how to create a JSX component and pass Props.
- [ ] I know how to use `useState` and handle the user's events.
- [ ] I can build and validate a controlled form without `alert()`.
- [ ] I can add, search, modify and remove objects without mutating the state.
- [ ] I can show lists with `map()` and use a stable `key`.
- [ ] I can serialise and deserialise data and preserve it across page reloads.
- [ ] I can separate an application into components and modules.

## References

- [React: Quick Start](https://react.dev/learn)
- [React: useState](https://react.dev/reference/react/useState)
- [React: input](https://react.dev/reference/react-dom/components/input)
- [React: Rendering Lists](https://react.dev/learn/rendering-lists)
- [React: Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state)
- [React: useEffect](https://react.dev/reference/react/useEffect)
- [Vite: First steps](https://vite.dev/guide/)
- [MDN: Window.localStorage](https://developer.mozilla.org/es/docs/Web/API/Window/localStorage)
