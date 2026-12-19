<p align="right">
  <a href="./LND-UT2-JavaScript-Basico.md" title="Español"><img src="../flags/es.svg" width="40" height="24" alt="Español"></a>
  <a href="./LND-UT2-JavaScript-Basico.en.md" title="English"><img src="../flags/gb.svg" width="40" height="24" alt="English"></a>
</p>

# U.T. 2 — JavaScript básico

*Una guía muy práctica: aprende haciendo*

## Contenido

- [0. Antes de empezar](#0-antes-de-empezar)
- [1. Tu primer script externo: variables y la consola](#1-tu-primer-script-externo-variables-y-la-consola)
    - [1.1. Tu primer script externo](#11-tu-primer-script-externo)
- [2. ¿Qué es el DOM? ¿Qué son los eventos?](#2-qué-es-el-dom-qué-son-los-eventos)
    - [2.1. El DOM](#21-el-dom)
    - [2.2. Eventos en JavaScript](#22-eventos-en-javascript)
    - [2.3. ¿Qué es una función?](#23-qué-es-una-función)
    - [2.4. Selección en el DOM y eventos: cambiar estilos al hacer clic](#24-selección-en-el-dom-y-eventos-cambiar-estilos-al-hacer-clic)
- [3. Manejo y validación sencilla de formularios](#3-manejo-y-validación-sencilla-de-formularios)
    - [3.1. ¿Qué es un formulario HTML?](#31-qué-es-un-formulario-html)
    - [3.2. Un ejemplo sencillo de validación de formularios](#32-un-ejemplo-sencillo-de-validación-de-formularios)
- [4. Colecciones de datos: Arrays de objetos y métodos de búsqueda](#4-colecciones-de-datos-arrays-de-objetos-y-métodos-de-búsqueda)
    - [4.1. JSON](#41-json)
    - [4.2. Arrays](#42-arrays)
    - [4.3. Funciones para trabajar con arrays de objetos](#43-funciones-para-trabajar-con-arrays-de-objetos)
    - [4.4. Un ejemplo de arrays de objetos](#44-un-ejemplo-de-arrays-de-objetos)
- [5. Persistencia con localStorage](#5-persistencia-con-localstorage)
    - [5.1. ¿Qué es localStorage?](#51-qué-es-localstorage)
    - [5.2. Los métodos JSON.stringify() y JSON.parse()](#52-los-métodos-jsonstringify-y-jsonparse)
    - [5.3. Un ejemplo con localStorage](#53-un-ejemplo-con-localstorage)
- [6. Módulos ESM (import y export)](#6-módulos-esm-import-y-export)
    - [6.1. ¿Qué son los módulos ESM?](#61-qué-son-los-módulos-esm)
    - [6.2. Un ejemplo con módulos ESM](#62-un-ejemplo-con-módulos-esm)

## 0. Antes de empezar

- Clona el proyecto: <https://github.com/tcrurav/LND-JAVASCRIPT-EXAMPLES.git>
- En este proyecto he puesto los comentarios en español para facilitar el aprendizaje del alumnado.
- En los proyectos de clase que haga el alumnado se seguirá la siguiente **guía de estilos**:
    - Lo que ve el usuario está en español.
    - Lo que trabaja el equipo de desarrollo está en inglés, incluidos:
        - Los comentarios.
        - Nombres de identificadores (`id`).
        - Nombres de clases (`class`).
        - Nombres de archivos HTML, CSS, JavaScript, imágenes, vídeos, etc.
        - Repito: todo en inglés salvo lo que ve el usuario.
    - Clases en JavaScript: `PascalCase`.
    - Variables y funciones en JavaScript: `camelCase`.
    - Constantes de JavaScript: `SNAKE_CASE` en mayúsculas. No es una obligación del lenguaje; en clase utilizaremos esta convención para diferenciar las constantes de las variables.
    - Estilos (atributos `id` y `class`): `hyphen-case` o `kebab-case` en minúsculas.
    - Etiquetas HTML en minúsculas.
    - Atributos de etiquetas HTML en minúsculas y sin separación antes y después del signo de igual.
    - Todos los ficheros deben estar formateados (opción **Format Document** de Visual Studio Code), con sangría de 4 espacios.
    - Los nombres de los ficheros deben estar en `hyphen-case` o `kebab-case` en minúsculas.

## 1. Tu primer script externo: variables y la consola

En Visual Studio Code abre una carpeta llamada `basic-javascript-exercise`.

> **MUY IMPORTANTE:** Siempre que vayas a hacer un proyecto nuevo, todos los ficheros del proyecto deben estar dentro de una carpeta. En Visual Studio Code debes abrir esa carpeta, no los ficheros aisladamente.

### 1.1. Tu primer script externo

Copia y pega el siguiente código HTML en `exercise-01.html`:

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

Crea ahora el fichero `js/exercise-01.js`:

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

En este ejemplo ten en cuenta que:

- `let` permite declarar una variable cuyo valor puede reasignarse.
- `const` permite declarar una constante: no puede reasignarse. Si contiene un objeto o un array, sus propiedades o elementos sí pueden modificarse.

> **Observa**
>
> Abre `exercise-01.html` en el navegador y pulsa **F12** (o **Ctrl + Shift + I**). Haz clic en la pestaña **Consola**. Verás los valores que muestra el script.

El resultado en tu navegador es el siguiente:

![Página del ejercicio 1 y mensajes de la consola: nombre del taller y número de bicicletas preparadas](imagenes/pagina-04-01.png)

> **Observa**
>
> Prueba a escribir en `exercise-01.js` la línea `WORKSHOP_NAME = "Nuevo Taller";`. Recarga y observa en la consola el error que emite el navegador por intentar reasignar una constante. Elimina después esa línea.

## 2. ¿Qué es el DOM? ¿Qué son los eventos?

### 2.1. El DOM

El DOM (Document Object Model) es una interfaz de programación que el navegador crea cuando carga una página web.

Convierte el código HTML en un árbol jerárquico de objetos que JavaScript puede leer, modificar, añadir o eliminar en tiempo real sin necesidad de recargar la página.

![Diagrama del DOM: estructura jerárquica de los elementos de un documento HTML](imagenes/pagina-04-02.png)

### 2.2. Eventos en JavaScript

En JavaScript, un evento es una señal que emite el navegador o el sistema cuando ocurre algo importante —como una acción del usuario o un cambio en el estado del documento—, a la cual nuestro código puede responder.

Ejemplos de eventos en JavaScript:

- **Del ratón (Mouse):** `click`, `dblclick`, `mousedown`, `mouseup`, `mousemove`, `mouseover`, `mouseout`.
- **Del teclado:** `keydown`, `keyup`.
- **De formularios:** `submit`, `focus`, `blur`, `change`.
- **Del navegador o documento:** `load`, `DOMContentLoaded`, `resize`, `scroll`.

### 2.3. ¿Qué es una función?

Una función es una forma de ponerle nombre a un conjunto de instrucciones.

Observa la sintaxis de una función:

![Sintaxis de una función: palabra reservada function, nombre, parámetros y cuerpo](imagenes/pagina-05-01.png)

```javascript
function myFunction(p1, p2) {
    console.log(p1 + p2);
}

myFunction(5, 7); // 12
```

Una función se puede escribir con notación tradicional o con notación *arrow* (función flecha):

![Comparación de la declaración de función tradicional y la función flecha, con parámetros y valor de retorno](imagenes/pagina-05-02.png)

**Función tradicional:**

```javascript
function sum(a, b) {
    return a + b;
}

const result = sum(5, 7);
console.log(result); // 12
```

**Función flecha (arrow function):**

```javascript
const sum = (a, b) => a + b;

const result = sum(5, 7);
console.log(result); // 12
```

Prueba los dos bloques por separado. Ambos devuelven el mismo resultado. En la función flecha con una única expresión, el retorno es implícito.

### 2.4. Selección en el DOM y eventos: cambiar estilos al hacer clic

Copia y pega el siguiente código HTML en `exercise-02.html`:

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

Crea ahora el fichero `js/exercise-02.js`:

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

El resultado en el navegador es:

![Ejercicio 2: texto del taller abierto, en verde y negrita, tras pulsar el botón](imagenes/pagina-06-01.png)

Aspectos para aprender en este ejemplo:

- `document.getElementById("toggle-status-btn")` busca el elemento cuyo `id` es `toggle-status-btn`.
- `actionButton.addEventListener("click", updateStatus)` indica que, cuando se haga clic sobre el botón referenciado en `actionButton`, se llamará a la función `updateStatus`.
- `textContent` permite cambiar el texto de un elemento y `style` modificar sus estilos en línea.

## 3. Manejo y validación sencilla de formularios

### 3.1. ¿Qué es un formulario HTML?

Un formulario HTML es una sección de una página web delimitada por la etiqueta `<form>` que permite a los usuarios introducir datos e información para enviarlos a un servidor y que este los procese.

![Estructura de un formulario HTML con action, label, input y botón submit](imagenes/pagina-07-01.png)

```html
<form action="/enviar-datos">
    <label for="name">Nombre:</label>
    <input type="text" id="name" name="name" placeholder="Ingresa tu nombre">
    <button type="submit">Enviar</button>
</form>
```

El atributo `name` del campo identifica el dato que se envía al servidor. En el ejemplo, la ruta `/enviar-datos` tendría que existir en el servidor.

Mostramos a continuación un elemento `<select>` que puede ir dentro de un formulario. No ponemos la etiqueta `<label>` correspondiente ni lo incluimos en un formulario para simplificar:

![Lista desplegable select con tres opciones: Manzana, Mango y Pera](imagenes/pagina-07-02.png)

```html
<select id="fruit" name="fruit">
    <option value="apple">Manzana</option>
    <option value="mango">Mango</option>
    <option value="pear">Pera</option>
</select>
```

A continuación mostramos el elemento `<input>` con `type="radio"` para las opciones mutuamente excluyentes que se conocen como botones de radio:

![Botones de radio: una sola opción de fruta seleccionada](imagenes/pagina-08-01.png)

```html
<input type="radio" id="radio-mango" name="fruit" value="mango">
<label for="radio-mango">Mango</label>

<input type="radio" id="radio-apple" name="fruit" value="apple">
<label for="radio-apple">Manzana</label>

<input type="radio" id="radio-pear" name="fruit" value="pear">
<label for="radio-pear">Pera</label>
```

Observa que el atributo `name` agrupa a varios botones de radio de forma que solo pueda estar seleccionado uno de ellos.

A continuación mostramos el elemento `<input>` con `type="checkbox"` para las casillas de verificación:

![Casillas de verificación: selección de varias frutas](imagenes/pagina-08-02.png)

```html
<input type="checkbox" id="check-apple" name="fruit" value="apple">
<label for="check-apple">Manzana</label>

<input type="checkbox" id="check-mango" name="fruit" value="mango">
<label for="check-mango">Mango</label>

<input type="checkbox" id="check-pear" name="fruit" value="pear">
<label for="check-pear">Pera</label>
```

A diferencia de los botones de radio, se pueden marcar varias casillas de verificación del mismo grupo.

> **IMPORTANTE:** En tu proyecto usa siempre valores en inglés para los atributos `id`, `name` y `for`. Escribe en español el texto que ve el usuario, incluido el `placeholder`. El valor de `value` puede ser español si es visible para el usuario; en un radio, checkbox u option suele representar un dato interno, así que conviene usar inglés.

### 3.2. Un ejemplo sencillo de validación de formularios

Copia y pega el siguiente código HTML en `exercise-03.html`:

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

Crea ahora el fichero `js/exercise-03.js`:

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

El resultado en el navegador cuando se pulsa el botón Validar sin haber introducido ningún dato es el siguiente: aparece el mensaje de validación.

![Ejercicio 3: mensaje de error al validar un campo de marca vacío](imagenes/pagina-09-01.png)

Al introducir un valor, el resultado es el siguiente:

![Ejercicio 3: confirmación de marca válida registrada mediante alert](imagenes/pagina-10-01.png)

**Aspectos importantes del documento HTML:**

- El atributo `action` del elemento `<form>` no está en el ejemplo, pero es interesante que lo conozcas. Contiene la URL que recibirá los datos introducidos por el usuario. Si no existe, como en nuestro ejemplo, el destino por defecto del envío es la URL de la propia página.
- El atributo `for` del elemento `<label>` debe tener el mismo valor que el atributo `id` del elemento `<input>` relacionado. Es la forma de relacionarlos.
- El atributo `placeholder` contiene el texto de ayuda que se muestra en el campo cuando el usuario no ha introducido ningún valor.
- Para enviar la información que ha introducido el usuario, normalmente incluimos un botón (elemento `<button>` o `<input>`) con atributo `type="submit"`.

**Aspectos importantes del fichero de JavaScript:**

- El evento `submit` se produce al enviar el formulario, por ejemplo, cuando el usuario hace clic sobre un botón con atributo `type="submit"` o, en determinados formularios, al pulsar Intro.
- `validateForm(event)` es una función que se ejecuta, en nuestro ejemplo, al producirse el evento `submit` y recibe un objeto `event` como parámetro. Este objeto contiene información del evento.
- `event.preventDefault()` evita el comportamiento por defecto del envío del formulario; así no se produce la navegación o recarga que normalmente ocurriría.

> **MUY IMPORTANTE:** Hemos utilizado aquí `alert()` para mostrar un mensaje por simplicidad. Evita usar `alert()` en tu proyecto.

## 4. Colecciones de datos: Arrays de objetos y métodos de búsqueda

### 4.1. JSON

JSON (JavaScript Object Notation) es un formato de texto ligero y estandarizado para el intercambio de datos.

Un objeto de JavaScript es una colección de propiedades (clave y valor). La sintaxis de los objetos literales se parece a la de JSON, pero **un objeto de JavaScript no es lo mismo que una cadena de texto JSON**. En JSON todas las claves deben ir entre comillas dobles y los valores booleanos se escriben `true` y `false`.

![Diagrama de un objeto con propiedades name, height, mass y faulty](imagenes/pagina-11-01.png)

Ejemplo de JSON válido (en el diagrama original aparece «falso», que debe escribirse `false`):

```json
{
    "name": "C-3PO",
    "height": 167,
    "mass": "75",
    "faulty": false
}
```

El objeto equivalente en JavaScript:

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

Un array (también conocido como arreglo o vector) es una estructura de datos que permite almacenar una colección de varios elementos en una sola variable.

![Array de tres objetos, cada uno con las propiedades fruit y quantity](imagenes/pagina-11-02.png)

```javascript
const fruits = [
    { fruit: "Manzana", quantity: 10 },
    { fruit: "Mango", quantity: 7 },
    { fruit: "Pera", quantity: 3 }
];

console.log(fruits[0]); // Primer objeto
```

Observa que se usan los corchetes `[]` para indicar que es un array, mientras que se usan llaves `{}` para cada objeto.

### 4.3. Funciones para trabajar con arrays de objetos

En los siguientes ejemplos utilizaremos un array de productos.

**El método `push()`**

Añade un elemento al final del array original. Devuelve la nueva longitud del array.

![Método push: estado del array antes y después de añadir una pera](imagenes/pagina-12-01.png)

```javascript
const products = [
    { name: "Manzana", quantity: 10 },
    { name: "Mango", quantity: 7 }
];

products.push({ name: "Pera", quantity: 5 });

console.log(products); // Array con tres objetos
```

Para los siguientes tres ejemplos, utiliza el array `products` después del `push()`.

**El método `find()`**

Devuelve el primer elemento del array que cumple la condición indicada. Si no encuentra ninguno, devuelve `undefined`.

![Método find: búsqueda del primer producto cuyo nombre es Mango](imagenes/pagina-12-02.png)

```javascript
const foundProduct = products.find(product => product.name === "Mango");
console.log(foundProduct); // { name: "Mango", quantity: 7 }
```

**El método `map()`**

Crea un nuevo array con el resultado de aplicar una función a cada uno de los elementos del array original.

![Método map: transformación del array en otro array de objetos que solo contienen el nombre](imagenes/pagina-13-01.png)

```javascript
const names = products.map(product => ({ name: product.name }));
console.log(names);
// [{ name: "Manzana" }, { name: "Mango" }, { name: "Pera" }]
```

**El método `filter()`**

Crea un nuevo array con todos los elementos que cumplen una condición.

![Método filter: filtrado de productos con cantidad mayor o igual que siete](imagenes/pagina-13-02.png)

```javascript
const inStock = products.filter(product => product.quantity >= 7);
console.log(inStock);
// [{ name: "Manzana", quantity: 10 }, { name: "Mango", quantity: 7 }]
```

### 4.4. Un ejemplo de arrays de objetos

Copia y pega el siguiente código HTML en `exercise-04.html`:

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

Crea ahora el fichero `js/exercise-04.js`:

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

El resultado en el navegador es el siguiente:

![Consola del ejercicio 4: inventario inicial, actualización de precio y supresión de bicicleta](imagenes/pagina-15-01.png)

Observa lo siguiente:

- `bikeCollection.push(newBike)` añade un nuevo objeto al array.
- `bikeCollection.find(aFunction)` devuelve el primer elemento del array para el que la función `aFunction` pasada como parámetro devuelve un valor verdadero, o `undefined` si no existe.
- `bikeCollection.map(aFunction)` recorre el array y ejecuta la función `aFunction` para cada elemento. Devuelve un nuevo array con los valores devueltos por dicha función.
- `bikeCollection.filter(aFunction)` devuelve un nuevo array con todos los elementos para los que la función `aFunction` devuelve verdadero.

Estas funciones permiten practicar las operaciones CRUD: **Create** (crear), **Read** (leer), **Update** (actualizar) y **Delete** (eliminar).

> **Nota:** En este ejercicio se utiliza `Date.now()` como identificador sencillo de ejemplo. No garantiza identificadores únicos si varias altas se producen en el mismo milisegundo.

## 5. Persistencia con localStorage

### 5.1. ¿Qué es localStorage?

`localStorage` es una característica de la Web Storage API de JavaScript que permite a las páginas web guardar datos de forma persistente directamente en el navegador del usuario.

Almacena pares de clave y valor como texto, separados por origen (protocolo, dominio y puerto). Los datos normalmente se conservan al cerrar y volver a abrir el navegador, hasta que se eliminan.

![Métodos localStorage.setItem y localStorage.getItem: guardar y recuperar datos asociados a una clave](imagenes/pagina-16-01.png)

```javascript
localStorage.setItem("user", "Ana");

const user = localStorage.getItem("user");
console.log(user); // "Ana"
```

Si la clave no existe, `getItem()` devuelve `null`.

### 5.2. Los métodos JSON.stringify() y JSON.parse()

Para convertir valores de JavaScript en texto JSON y viceversa existen estos dos métodos:

![Comparación de JSON.stringify y JSON.parse: serialización y deserialización de un objeto](imagenes/pagina-16-02.png)

```javascript
const user = { name: "Ana", age: 25 };

const serializedUser = JSON.stringify(user);
console.log(serializedUser); // '{"name":"Ana","age":25}'

const recoveredUser = JSON.parse(serializedUser);
console.log(recoveredUser); // { name: "Ana", age: 25 }
```

- `JSON.stringify()` transforma un valor de JavaScript compatible con JSON en una cadena de texto JSON.
- `JSON.parse()` interpreta una cadena de texto JSON válida y devuelve el valor de JavaScript correspondiente.

### 5.3. Un ejemplo con localStorage

Copia y pega el siguiente código HTML en `exercise-05.html`:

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

Crea ahora el fichero `js/exercise-05.js`:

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

El resultado en el navegador es el siguiente:

![Ejercicio 5: botones de guardar y recuperar, y contenido de localStorage en las herramientas de desarrollo](imagenes/pagina-18-01.png)

Ten en cuenta los siguientes aspectos:

- En la pestaña **Application** de las herramientas del navegador, accesibles con F12, puedes ver el contenido de `localStorage`. La ubicación de esta pestaña puede variar de un navegador a otro.
- `JSON.stringify()` permite serializar el array de objetos a una cadena de texto JSON para guardarlo.
- `JSON.parse()` permite recuperar el array de objetos a partir de la cadena almacenada.

## 6. Módulos ESM (import y export)

### 6.1. ¿Qué son los módulos ESM?

Para evitar que todo el código resida en un único fichero, creamos módulos específicos e independientes.

De esta manera podemos exportar código creado en un fichero, y luego importarlo en otro fichero.

![Diagrama de exportación e importación de módulos ESM, con el ejemplo de math.js y app.js](imagenes/pagina-19-01.png)

**Ejemplo de módulo `math.js`:**

```javascript
export function sum(a, b) {
    return a + b;
}

export const PI = 3.1416;
```

**Ejemplo de archivo `app.js` que utiliza el módulo:**

```javascript
import { sum, PI } from "./math.js";

console.log(sum(5, 7)); // 12
console.log(PI); // 3.1416
```

También puedes exportar varios elementos al final del archivo con `export { sum, PI };`, en lugar de escribir `export` delante de cada declaración. Para importar una exportación con nombre se usan llaves, por ejemplo, `import { sum } from "./math.js";`. Otra opción es `import * as math from "./math.js";` para importar todos los elementos exportados como un espacio de nombres. La sintaxis sin llaves, `import sum from "./math.js";`, requiere que exista una exportación por defecto (`export default`).

### 6.2. Un ejemplo con módulos ESM

Copia y pega el siguiente código HTML en `exercise-06.html`:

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

Crea ahora el fichero `js/exercise-06-main.js`:

```javascript
// Mediante import consumimos exclusivamente lo necesario de nuestro módulo de almacenamiento
import { saveList, loadList } from "./exercise-06-storage.js";

const sampleBikes = [{ id: 1, brand: "Merida", model: "Big Nine", price: 599 }];

saveList(sampleBikes);

const recoveredData = loadList();
console.log("Datos obtenidos a través del módulo importado:", recoveredData);
```

Crea ahora el fichero `js/exercise-06-storage.js`:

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

El resultado en el navegador es el siguiente:

![Ejercicio 6: datos obtenidos en la consola mediante el módulo ESM importado](imagenes/pagina-20-01.png)

**Métodos de localStorage:**

- `localStorage.setItem("key", value)` guarda un valor como texto con la clave indicada.
- `localStorage.getItem("key")` devuelve el valor asociado a la clave como una cadena de texto, o `null` si la clave no existe.

> **IMPORTANTE:** Cuando utilices `type="module"`, ejecuta el proyecto con un servidor de desarrollo como **Live Server** en Visual Studio Code. La apertura directa del archivo con doble clic (`file:///`) suele bloquear la carga de módulos por restricciones de seguridad (CORS). Usa también el servidor de desarrollo para los ejercicios con `localStorage`.
