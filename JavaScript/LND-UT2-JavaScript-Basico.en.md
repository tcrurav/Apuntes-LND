<p align="right">
  <a href="./LND-UT2-JavaScript-Basico.md" title="Español"><img src="../flags/es.svg" width="40" height="24" alt="Español"></a>
  <a href="./LND-UT2-JavaScript-Basico.en.md" title="English"><img src="../flags/gb.svg" width="40" height="24" alt="English"></a>
</p>

# Unit 2 — JavaScript Basics

*A hands-on guide to learning by doing*

## Contents

- [0. Getting started](#0-getting-started)
- [1. Your first external script: variables and console](#1-your-first-external-script-variables-and-console)
    - [1.1. Your first external script](#11-your-first-external-script)
- [2. What is the DOM? What are events?](#2-what-is-the-dom-what-are-events)
    - [2.1. The DOM](#21-the-dom)
    - [2.2. Events in JavaScript](#22-events-in-javascript)
    - [2.3. What is a function?](#23-what-is-a-function)
    - [2.4. Selection in the DOM and events: change styles by clicking](#24-selection-in-the-dom-and-events-change-styles-by-clicking)
- [3. Simple handling and validation of forms](#3-simple-handling-and-validation-of-forms)
    - [3.1. What is an HTML Form?](#31-what-is-an-html-form)
    - [3.2. A simple example of validation of forms](#32-a-simple-example-of-validation-of-forms)
- [4. Data collection: Arrays of objects and search methods](#4-data-collection-arrays-of-objects-and-search-methods)
    - [4.1. JSON](#41-json)
    - [4.2. Arrays](#42-arrays)
    - [4.3. Functions for working with object arrays](#43-functions-for-working-with-object-arrays)
    - [4.4. An example of arrays of objects](#44-an-example-of-arrays-of-objects)
- [5. Persistence with localStorage](#5-persistence-with-localstorage)
    - [5.1. What is localStorage?](#51-what-is-localstorage)
    - [5.2. The JSON.stringify() and JSON.parse() methods](#52-the-jsonstringify-and-jsonparse-methods)
    - [5.3. An example with localStorage](#53-an-example-with-localstorage)
- [6. ESM modules (import and export)](#6-esm-modules-import-and-export)
    - [6.1. What are the ESM modules?](#61-what-are-the-esm-modules)
    - [6.2. An example with ESM modules](#62-an-example-with-esm-modules)

## 0. Getting started

- Clone the project: <https://github.com/tcrurav/LND-JAVASCRIPT-EXAMPLES.git>
- The comments in this project are in Spanish to help students follow the examples.
- Follow these style guidelines for class projects.
    - Write user-facing text in Spanish.
    - Use English for everything the development team works with, including
        - The comments.
        - Identification names (`id`).
        - Class names (`class`).
        - File names for HTML, CSS, JavaScript, images, videos and other assets.
        - I repeat: everything in English except what the user sees.
    - JavaScript classes: `PascalCase`.
    - Variables and functions in JavaScript: `camelCase`.
    - Use uppercase `SNAKE_CASE` for JavaScript constants. This classroom convention helps distinguish constants from variables.
    - Styles (attributes `id` and `class`): `hyphen-case` or `kebab-case` in lowercase.
    - Write HTML tags in lowercase.
    - Write HTML attributes in lowercase with no spaces around the equals sign.
    - Use **Format Document** in Visual Studio Code and set indentation to four spaces.
    - Use lowercase `hyphen-case` or `kebab-case` for file names.

## 1. Your first external script: variables and console

In Visual Studio Code it opens a folder called `basic-javascript-exercise`.

> **VERY IMPORTANT:** Whenever you are going to make a new project, all project files must be inside a folder. In Visual Studio Code you must open that folder, not files in isolation.

### 1.1. Your first external script

Copy and paste the following HTML code in `exercise-01.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JS - Ej.1</title>
</head>

<body>
    <h1>Ejercicio 1</h1>
    <p id="welcome-message">Abre la consola del navegador pulsando F12</p>

    <!-- La etiqueta script enlaza el archivo externo de JavaScript -->
    <script src="js/exercise-01.js"></script>
</body>

</html>
```

Create the `js/exercise-01.js` file now:

```javascript
// Declaración de una constante: su valor asignado no cambia
const WORKSHOP_NAME = "Bicis Rápidas";

// Declaración de una variable con let: su valor cambiará a lo largo del tiempo
let availableBikes = 5;

// Incrementamos el valor de la variable
availableBikes = availableBikes + 2;

// Imprimimos la información en la consola de depuración del navegador
console.log("Nombre del taller:", WORKSHOP_NAME);
console.log("Bicicletas preparadas:", availableBikes);
```

In this example, note that:

- `let` allows to declare a variable whose value can be reallocated.
- `const` allows to declare a constant: it cannot be reassigned. If it contains an object or an array, its properties or elements can be modified.

> **Take a closer look**
>
> Open `exercise-01.html` in the browser and press F12 (or Ctrl + Shift + I). Click on the Console tab. You will see the values shown by the script.

The result in your browser is as follows:

![Exercise 1 page and console messages: workshop name and number of bicycles prepared](imagenes/pagina-04-01.png)

> **Take a closer look**
>
> Try to write in `exercise-01.js` the `WORKSHOP_NAME = "Nuevo Taller";` line. Reload and observe in the console the error that the browser emits by trying to reassign a constant. Then remove that line.

## 2. What is the DOM? What are events?

### 2.1. The DOM

The DOM (Document Object Model) is a programming interface that the browser creates when it uploads a website.

Convert the HTML code into a hierarchical tree of objects that JavaScript can read, modify, add or delete in real time without reloading the page.

![DOM Diagram: hierarchical structure of the elements of an HTML document](imagenes/pagina-04-02.png)

### 2.2. Events in JavaScript

In JavaScript, an event is a signal that emits the browser or system when something important happens - as a user action or a change in the status of the document - to which our code can respond.

Examples of events in JavaScript:

- Mouse: `click`, `dblclick`, `mousedown`, `mouseup`, `mousemove`, `mouseover`, `mouseout`.
- Keyboard: `keydown`, `keyup`.
- Forms: `submit`, `focus`, `blur`, `change`.
- From the browser or document: `load`, `DOMContentLoaded`, `resize`, `scroll`.

### 2.3. What is a function?

A function is a way to name a set of instructions.

Note the syntax of a function:

![Syntax of a function: reserved word function, name, parameters and body](imagenes/pagina-05-01.png)

```javascript
function myFunction(p1, p2) {
    console.log(p1 + p2);
}

myFunction(5, 7); // 12
```

You can use a traditional function declaration or an *arrow function*.

![Comparison of traditional function statement and arrow function, with parameters and return value](imagenes/pagina-05-02.png)

Traditional function:

```javascript
function sum(a, b) {
    return a + b;
}

const result = sum(5, 7);
console.log(result); // 12
```

Arrow function:

```javascript
const sum = (a, b) => a + b;

const result = sum(5, 7);
console.log(result); // 12
```

Try the two blocks separately. Both return the same result. In the arrow function with a single expression, the return is implicit.

### 2.4. Selection in the DOM and events: change styles by clicking

Copy and paste the following HTML code in `exercise-02.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JS - Ej.2</title>
</head>

<body>
    <h1>Ejercicio 2</h1>
    <p id="status-text">Estado actual: Taller cerrado</p>
    <button type="button" id="toggle-status-btn">Cambiar Estado</button>

    <script src="js/exercise-02.js"></script>
</body>

</html>
```

Create the `js/exercise-02.js` file now:

```javascript
function listenOnButton() {
    // Localizamos el botón por su id
    const actionButton = document.getElementById("toggle-status-btn");

    // addEventListener vincula el clic del ratón con la llamada a la función
    actionButton.addEventListener("click", updateStatus);
}

// Función que modifica el contenido textual y las propiedades visuales del párrafo
function updateStatus() {
    // getElementById recupera la referencia del nodo con ese id exacto
    const statusParagraph = document.getElementById("status-text");

    // Modificamos el contenido y los estilos directamente desde el DOM
    statusParagraph.textContent = "Estado actual: Taller abierto";
    statusParagraph.style.color = "green";
    statusParagraph.style.fontWeight = "bold";
}

listenOnButton();
```

The result in the browser is:

![Exercise 2: open workshop text, in green and bold, after pressing the button](imagenes/pagina-06-01.png)

Aspects to learn in this example:

- `document.getElementById("toggle-status-btn")` looks for the element whose `id` is `toggle-status-btn`.
- `actionButton.addEventListener("click", updateStatus)` indicates that when you click on the reference button in `actionButton`, you will call the `updateStatus` function.
- `textContent` allows to change the text of an element and `style` to modify its online styles.

## 3. Simple handling and validation of forms

### 3.1. What is an HTML Form?

An HTML form is a section of a website delimited by the tag `<form>` that allows users to enter data and information to send them to a server and to process them.

![Structure of an HTML form with action, label, input and button submit](imagenes/pagina-07-01.png)

```html
<form action="/enviar-datos">
    <label for="name">Nombre:</label>
    <input type="text" id="name" name="name" placeholder="Ingresa tu nombre">
    <button type="submit">Enviar</button>
</form>
```

The field attribute `name` identifies the data that is sent to the server. In the example, the route `/enviar-datos` would have to exist on the server.

We show below an element `<select>` that can go into a form. We do not put the corresponding tag `<label>` or include it in a form to simplify:

![Select drop-down list with three options: Apple, Mango and Pera](imagenes/pagina-07-02.png)

```html
<select id="fruit" name="fruit">
    <option value="apple">Manzana</option>
    <option value="mango">Mango</option>
    <option value="pear">Pera</option>
</select>
```

Below we show the element `<input>` with `type="radio"` for the mutually exclusive options known as radio buttons:

![Radio Buttons: a single choice of selected fruit](imagenes/pagina-08-01.png)

```html
<input type="radio" id="radio-mango" name="fruit" value="mango">
<label for="radio-mango">Mango</label>

<input type="radio" id="radio-apple" name="fruit" value="apple">
<label for="radio-apple">Manzana</label>

<input type="radio" id="radio-pear" name="fruit" value="pear">
<label for="radio-pear">Pera</label>
```

Note that the `name` attribute brings together several radio buttons so that only one of them can be selected.

Below we show the element `<input>` with `type="checkbox"` for the verification boxes:

![Verification boxes: selection of several fruit](imagenes/pagina-08-02.png)

```html
<input type="checkbox" id="check-apple" name="fruit" value="apple">
<label for="check-apple">Manzana</label>

<input type="checkbox" id="check-mango" name="fruit" value="mango">
<label for="check-mango">Mango</label>

<input type="checkbox" id="check-pear" name="fruit" value="pear">
<label for="check-pear">Pera</label>
```

Unlike the radio buttons, several check boxes in the same group can be marked.

> **IMPORTANT:** In your project you always use English values for attributes `id`, `name` and `for`. Write in Spanish the text you see, including the `placeholder`. The value of `value` can be Spanish if it is visible to the user; on a radio, checkbox or option usually represents an internal data, so you should use English.

### 3.2. A simple example of validation of forms

Copy and paste the following HTML code in `exercise-03.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JS - Ej.3</title>
</head>

<body>
    <h1>Ejercicio 3</h1>
    <form id="brand-form">
        <label for="brand-input">Marca de bicicleta:</label>
        <input type="text" id="brand-input" placeholder="Ej: Orbea">
        <button type="submit" id="save-brand-btn">Validar</button>
        <p id="error-message" style="color: red;"></p>
    </form>

    <script src="js/exercise-03.js"></script>
</body>

</html>
```

Create the `js/exercise-03.js` file now:

```javascript
function listenOnForm() {
    const formElement = document.getElementById("brand-form");
    formElement.addEventListener("submit", validateForm);
}

function validateForm(event) {
    // event.preventDefault() evita el envío normal del formulario
    event.preventDefault();

    const brandInput = document.getElementById("brand-input");
    const errorMessage = document.getElementById("error-message");

    // .trim() descarta posibles espacios vacíos al principio y al final
    const enteredValue = brandInput.value.trim();

    // Verificamos si el usuario dejó el campo vacío
    if (enteredValue === "") {
        errorMessage.textContent = "El campo no puede estar vacío.";
    } else {
        errorMessage.textContent = "";
        alert("Marca válida registrada: " + enteredValue);
        brandInput.value = ""; // Vaciamos el input tras validar
    }
}

listenOnForm();
```

The result in the browser when the Validar button is pressed without any data is as follows: the validation message appears.

![Exercise 3: error message when validating an empty brand field](imagenes/pagina-09-01.png)

When introducing a value, the result is as follows:

![Exercise 3: confirmation of valid brand registered by alert](imagenes/pagina-10-01.png)

Important aspects of the HTML document:

- The `action` attribute of element `<form>` is not in the example, but it is interesting that you know it. It contains the URL that will receive the data entered by the user. If it does not exist, as in our example, the default destination of the shipment is the URL of the page itself.
- The `for` attribute of the `<label>` element must have the same value as the `id` attribute of the related `<input>` element. It is the way to relate them.
- The `placeholder` attribute contains the help text shown in the field when the user has not entered any value.
- To send the information that the user has entered, we usually include a button (element `<button>` or `<input>`) with attribute `type="submit"`.

Important aspects of JavaScript file:

- The `submit` event occurs when sending the form, for example, when the user clicks on a button with `type="submit"` attribute or, in certain forms, when pressing Enter.
- `validateForm(event)` is a function that runs, in our example, when the event `submit` occurs and receives an object `event` as a parameter. This object contains information about the event.
- `event.preventDefault()` avoids the default behavior of sending the form; this does not result in the navigation or relaying that would normally occur.

> **VERY IMPORTANT:** We have used here `alert()` to show a message for simplicity. Avoid using `alert()` in your project.

## 4. Data collection: Arrays of objects and search methods

### 4.1. JSON

JSON (JavaScript Object Note) is a light and standardized text format for data exchange.

A JavaScript object is a collection of properties (key and value). The syntax of the object literals is similar to that of JSON, but a JavaScript object is not the same as a JSON text string. In JSON all the keys must go between double quotes and the Boolean values are written `true` and `false`.

![Diagram of an object with name, height, mass and faulty properties](imagenes/pagina-11-01.png)

Example of valid JSON (in the original diagram it appears) false, which must be written `false`):

```json
{
    "name": "C-3PO",
    "height": 167,
    "mass": "75",
    "faulty": false
}
```

The equivalent object in JavaScript:

```javascript
const robot = {
    name: "C-3PO",
    height: 167,
    mass: "75",
    faulty: false
};

console.log(robot.name);
```

### 4.2. Arrays

An array (also known as an arrangement or vector) is a data structure that allows a collection of several elements to be stored in a single variable.

![Array of three objects, each with fruit and quantity properties](imagenes/pagina-11-02.png)

```javascript
const fruits = [
    { fruit: "Manzana", quantity: 10 },
    { fruit: "Mango", quantity: 7 },
    { fruit: "Pera", quantity: 3 }
];

console.log(fruits[0]); // Primer objeto
```

Square brackets `[]` enclose the array. Curly braces `{}` enclose each object.

### 4.3. Functions for working with object arrays

In the following examples we will use an array of products.

The method `push()`

Add an element to the end of the original array. Returns the new length of the array.

![Push method: status of the array before and after adding a pear](imagenes/pagina-12-01.png)

```javascript
const products = [
    { name: "Manzana", quantity: 10 },
    { name: "Mango", quantity: 7 }
];

products.push({ name: "Pera", quantity: 5 });

console.log(products); // Array con tres objetos
```

For the following three examples, use the array `products` after `push()`.

The method `find()`

Returns the first element of the array that meets the required condition. If you do not find any, return `undefined`.

![Find method: search for the first product whose name is Mango](imagenes/pagina-12-02.png)

```javascript
const foundProduct = products.find(product => product.name === "Mango");
console.log(foundProduct); // { name: "Mango", quantity: 7 }
```

The method `map()`

It creates a new array with the result of applying a function to each of the elements of the original array.

![Map method: transformation of the array into another array of objects that contain only the name](imagenes/pagina-13-01.png)

```javascript
const names = products.map(product => ({ name: product.name }));
console.log(names);
// [{ name: "Manzana" }, { name: "Mango" }, { name: "Pera" }]
```

The method `filter()`

It creates a new array with all the elements that meet a condition.

![Filter method: Filtering of products with a quantity greater than or equal to seven](imagenes/pagina-13-02.png)

```javascript
const inStock = products.filter(product => product.quantity >= 7);
console.log(inStock);
// [{ name: "Manzana", quantity: 10 }, { name: "Mango", quantity: 7 }]
```

### 4.4. An example of arrays of objects

Copy and paste the following HTML code in `exercise-04.html`:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JS - Ej.4</title>
</head>
<body>
    <h1>Ejercicio 4</h1>
    <p>Operaciones CRUD en memoria (abre la consola para ver los resultados)</p>

    <script src="js/exercise-04.js"></script>
</body>
</html>
```

Create the `js/exercise-04.js` file now:

```javascript
// Array inicial de objetos bicicleta
let bikeCollection = [
    { id: 1, brand: "Orbea", model: "Alma", price: 850 },
    { id: 2, brand: "Trek", model: "Marlin", price: 650 }
];

// CREATE: push inserta un nuevo objeto al final del array
function addNewBike(brandName, modelName, itemPrice) {
    const newBike = {
        id: Date.now(), // Marca temporal como identificador de ejemplo
        brand: brandName,
        model: modelName,
        price: itemPrice
    };
    bikeCollection.push(newBike);
}

// READ: find busca el primer elemento que cumpla la condición indicada
function findBike(targetId) {
    return bikeCollection.find(function (bike) {
        return bike.id === targetId;
    });
}

// UPDATE: map crea un nuevo array sustituyendo los datos del id correspondiente
function updateBikePrice(targetId, newPrice) {
    bikeCollection = bikeCollection.map(function (bike) {
        if (bike.id === targetId) {
            return { id: bike.id, brand: bike.brand, model: bike.model, price: newPrice };
        }
        return bike;
    });
}

// DELETE: filter genera un nuevo array descartando el id que queremos suprimir
function removeBike(targetId) {
    bikeCollection = bikeCollection.filter(function (bike) {
        return bike.id !== targetId;
    });
}

// Comprobaciones
addNewBike("Specialized", "Rockhopper", 720);
console.log("Inventario tras añadir:", bikeCollection);

updateBikePrice(1, 950);
console.log("Inventario tras actualizar precio del ID 1:", bikeCollection);

removeBike(2);
console.log("Inventario tras suprimir ID 2:", bikeCollection);
```

The result in the browser is as follows:

![Exercise console 4: initial inventory, price update and bike suppression](imagenes/pagina-15-01.png)

Notes the following:

- `bikeCollection.push(newBike)` adds a new object to the array.
- `bikeCollection.find(aFunction)` returns the first element of the array for which the `aFunction` function passed as a parameter returns a true value, or `undefined` if it does not exist.
- `bikeCollection.map(aFunction)` runs the array and runs the `aFunction` function for each element. It returns a new array with the values returned by that function.
- `bikeCollection.filter(aFunction)` returns a new array with all the elements for which the `aFunction` function returns true.

These functions allow for CRUD operations: Create (create), Read (read), Update (update) and Delete (delete).

> **Note:** In this exercise `Date.now()` is used as a simple example identifier. It does not guarantee unique identifiers if several high ones are produced in the same millisecond.

## 5. Persistence with localStorage

### 5.1. What is localStorage?

`localStorage` is a feature of JavaScript's Web Storage API that allows web pages to persistently save data directly into the user's browser.

It stores pairs of key and value as text, separated by origin (protocol, domain and port). Data are usually kept when closing and reopening the browser, until they are deleted.

![LocalStorage.setItem and localStorage.getItem: save and recover data associated with a key](imagenes/pagina-16-01.png)

```javascript
localStorage.setItem("user", "Ana");

const user = localStorage.getItem("user");
console.log(user); // "Ana"
```

If the key does not exist, `getItem()` returns `null`.

### 5.2. The JSON.stringify() and JSON.parse() methods

To convert JavaScript values into JSON text and vice versa there are these two methods:

![Comparison of JSON.stringify and JSON.parse: serialization and deerialization of an object](imagenes/pagina-16-02.png)

```javascript
const user = { name: "Ana", age: 25 };

const serializedUser = JSON.stringify(user);
console.log(serializedUser); // '{"name":"Ana","age":25}'

const recoveredUser = JSON.parse(serializedUser);
console.log(recoveredUser); // { name: "Ana", age: 25 }
```

- `JSON.stringify()` transforms a JSON-compatible JavaScript value into a JSON text string.
- `JSON.parse()` interprets a valid JSON text string and returns the corresponding JavaScript value.

### 5.3. An example with localStorage

Copy and paste the following HTML code in `exercise-05.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JS - Ej.5</title>
</head>

<body>
    <h1>Ejercicio 5</h1>
    <button type="button" id="save-data-btn">Guardar Bicicletas</button>
    <button type="button" id="read-data-btn">Recuperar Bicicletas</button>

    <script src="js/exercise-05.js"></script>
</body>

</html>
```

Create the `js/exercise-05.js` file now:

```javascript
const STORAGE_KEY = "workshop-inventory-data";

const initialBikes = [
    { id: 101, brand: "BH", model: "Expert", price: 600 },
    { id: 102, brand: "Cannondale", model: "Trail", price: 780 }
];

function persistCollection() {
    // JSON.stringify convierte estructuras complejas de JavaScript a un string de texto
    const serializedData = JSON.stringify(initialBikes);
    localStorage.setItem(STORAGE_KEY, serializedData);
    console.log("Texto guardado en localStorage:", serializedData);
}

function retrieveCollection() {
    const rawData = localStorage.getItem(STORAGE_KEY);

    // Si la clave no ha sido creada previamente en el navegador, getItem retorna null
    if (rawData === null) {
        console.log("No existen registros guardados.");
        return [];
    }

    // JSON.parse convierte la cadena de texto plano de nuevo a objetos y arrays útiles
    const parsedData = JSON.parse(rawData);
    console.log("Datos deserializados listos para su uso:", parsedData);
    return parsedData;
}

function listenOnSaveButton() {
    document.getElementById("save-data-btn").addEventListener("click", persistCollection);
}

function listenOnReadButton() {
    document.getElementById("read-data-btn").addEventListener("click", retrieveCollection);
}

listenOnSaveButton();
listenOnReadButton();
```

The result in the browser is as follows:

![Exercise 5: save and recover buttons, and localStorage content in development tools](imagenes/pagina-18-01.png)

Take into account the following aspects:

- In the Application tab of the browser tools, accessible with F12, you can see the content of `localStorage`. The location of this tab may vary from browser to browser.
- `JSON.stringify()` allows to serialize the array of objects to a JSON text string to save it.
- `JSON.parse()` allows to recover the array of objects from the stored string.

## 6. ESM modules (import and export)

### 6.1. What are the ESM modules?

To prevent the entire code from residing in a single file, we create specific and independent modules.

This way we can export code created in one file, and then import it in another file.

![Export and import diagram of ESM modules, with the example of math.js and app.js](imagenes/pagina-19-01.png)

Module example `math.js`:

```javascript
export function sum(a, b) {
    return a + b;
}

export const PI = 3.1416;
```

Example of `app.js` file using the module:

```javascript
import { sum, PI } from "./math.js";

console.log(sum(5, 7)); // 12
console.log(PI); // 3.1416
```

You can also export several items at the end of the file with `export { sum, PI };`, instead of writing `export` in front of each statement. To import a named export, for example, `import { sum } from "./math.js";` is used. Another option is `import * as math from "./math.js";` to import all items exported as a namespace. The syntax without braces, `import sum from "./math.js";`, requires a default export (`export default`).

### 6.2. An example with ESM modules

Copy and paste the following HTML code in `exercise-06.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JS - Ej.6</title>
</head>

<body>
    <h1>Ejercicio 6</h1>
    <p>Comprueba en la consola la importación modular con ESM</p>

    <!-- El atributo type="module" activa la sintaxis import y export -->
    <script type="module" src="js/exercise-06-main.js"></script>
</body>

</html>
```

Create the `js/exercise-06-main.js` file now:

```javascript
// Mediante import consumimos exclusivamente lo necesario de nuestro módulo de almacenamiento
import { saveList, loadList } from "./exercise-06-storage.js";

const sampleBikes = [{ id: 1, brand: "Merida", model: "Big Nine", price: 599 }];

saveList(sampleBikes);

const recoveredData = loadList();
console.log("Datos obtenidos a través del módulo importado:", recoveredData);
```

Create the `js/exercise-06-storage.js` file now:

```javascript
const STORAGE_KEY = "modular-bikes-collection";

// Con export indicamos que esta función está disponible para ser importada por otros ficheros
export function saveList(dataList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataList));
}

export function loadList() {
    const rawData = localStorage.getItem(STORAGE_KEY);
    return rawData ? JSON.parse(rawData) : [];
}
```

The result in the browser is as follows:

![Exercise 6: data obtained on the console using the imported ESM module](imagenes/pagina-20-01.png)

LocalStorage methods:

- `localStorage.setItem("key", value)` saves a text value with the indicated key.
- `localStorage.getItem("key")` returns the value associated with the key as a text string, or `null` if the key does not exist.

> **IMPORTANT:** When you use `type="module"`, run the project with a development server like Live Server in Visual Studio Code. Direct opening of the file with double-click (`file:///`) usually blocks the loading of modules by security restrictions (CORS). Use also the development server for exercises with `localStorage`.
