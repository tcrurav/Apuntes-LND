<p align="right">
  <a href="./LND-UT2-React-TypeScript-Basico.md" title="Español"><img src="../flags/es.svg" width="40" height="24" alt="Español"></a>
  <a href="./LND-UT2-React-TypeScript-Basico.en.md" title="English"><img src="../flags/gb.svg" width="40" height="24" alt="English"></a>
</p>

# U.T. 4 — React básico con TypeScript

**Lenguajes de Marcas y Sistemas de Gestión de Información (LND)**

Aprenderemos React construyendo, paso a paso, una pequeña aplicación para gestionar el inventario de un taller de bicicletas. Utilizaremos TypeScript desde el primer ejercicio.

## Índice

- [0. Preparación del entorno](#0-preparación-del-entorno)
- [1. Componentes, TSX y props](#1-componentes-tsx-y-props)
- [2. Estado y eventos](#2-estado-y-eventos)
- [3. Formularios controlados y validación](#3-formularios-controlados-y-validación)
- [4. Colecciones tipadas y operaciones CRUD](#4-colecciones-tipadas-y-operaciones-crud)
- [5. Persistencia con localStorage y useEffect](#5-persistencia-con-localstorage-y-useeffect)
- [6. Módulos y componentes reutilizables](#6-módulos-y-componentes-reutilizables)
- [7. Comprueba lo aprendido](#7-comprueba-lo-aprendido)
- [8. Referencias](#8-referencias)

## 0. Preparación del entorno

### 0.1. Objetivos

Al finalizar esta unidad serás capaz de:

- Crear un proyecto de React con Vite y TypeScript.
- Escribir componentes funcionales con TSX y definir el tipo de sus props.
- Utilizar `useState` para gestionar información y reaccionar a eventos.
- Crear formularios controlados con validaciones.
- Representar una colección de objetos mediante tipos y realizar operaciones CRUD.
- Conservar los datos entre recargas del navegador y comprobar su estructura al recuperarlos.
- Organizar una aplicación en componentes y módulos con responsabilidades diferenciadas.

Se presupone que ya conoces HTML, CSS, JavaScript básico, funciones, objetos, arrays y sus métodos. No es necesario haber utilizado TypeScript antes.

### 0.2. ¿Qué aporta TypeScript?

TypeScript amplía JavaScript con un sistema de tipos. Nos ayuda a detectar errores antes de ejecutar la aplicación y facilita el autocompletado del editor.

```ts
let brand: string = "Orbea";
let price: number = 850;
let available: boolean = true;

// Más adelante veremos que al descomentar la línea siguiente TypeScript nos avisará de que el valor no coincide con el tipo declarado:
// price = "ochocientos";
```

En muchos casos no necesitamos escribir el tipo: TypeScript puede deducirlo.

```ts
const workshopName = "Pedal y Ruta"; // string literal
let stock = 5;                       // number
```

Utilizaremos también tipos de objetos:

```ts
type Bike = {
    id: string;
    brand: string;
    model: string;
    price: number;
};

const bike: Bike = {
    id: "bike-1",
    brand: "Orbea",
    model: "Alma",
    price: 850
};
```

Una `interface` también permite describir un objeto. Para esta unidad emplearemos principalmente `type`, aunque ambas opciones son válidas para las props y los modelos de datos.

Otros tipos útiles:

| Tipo | Significado |
| --- | --- |
| `string` | Una cadena de texto |
| `number` | Un número |
| `boolean` | Verdadero o falso |
| `Bike[]` | Un array cuyos elementos son de tipo Bike |
| `Bike \| null` | Una bicicleta o ausencia explícita de valor |
| `Bike \| undefined` | Una bicicleta o un valor no definido |
| `"open" \| "closed"` | Solo uno de esos dos valores |
| `unknown` | Un valor que debemos comprobar antes de utilizar |
| `(id: string) => void` | Una función que recibe un identificador y cuyo resultado no se utiliza |

> **Importante:** TypeScript comprueba el código, pero sus tipos desaparecen cuando se transforma en JavaScript. No valida automáticamente los datos que introduce el usuario, que recibe una aplicación desde una API o que lee del almacenamiento del navegador.

### 0.3. Creación del proyecto

Necesitarás:

- Node.js en una versión LTS compatible con la versión de Vite instalada.
- npm (se instala normalmente con Node.js).
- Visual Studio Code y un navegador moderno.

Comprueba las versiones:

```bash
node -v
npm -v
```

Crea el proyecto (fíjate en la plantilla `react-ts`, no `react`):

```bash
npm create vite@latest basic-react-ts-exercises -- --template react-ts
cd basic-react-ts-exercises
npm install
npm run dev
```

Abre la dirección que aparece en la terminal, normalmente http://localhost:5173. Abre en VS Code la carpeta del proyecto completa. No ejecutes `index.html` directamente ni uses Live Server: necesitaremos que Vite procese los módulos.

La plantilla incluye React, TypeScript y las correspondientes declaraciones de tipos. Conserva los archivos de configuración de TypeScript y Vite que se han generado.

| Comando | Resultado |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npx tsc --noEmit -p tsconfig.app.json` | Comprueba los tipos del código de la aplicación |
| `npm run lint` | Ejecuta el analizador estático (linter) configurado en la plantilla |
| `npm run build` | Comprueba los tipos según el script de la plantilla y genera la versión de producción |

> **Observa:** que la página se vea en el navegador no garantiza que el código carezca de errores de tipos. Vite transforma el código para el desarrollo, pero debes ejecutar también la comprobación de TypeScript.

### 0.4. Convenciones de trabajo

- Textos de la interfaz en español.
- Identificadores de programación en inglés.
- Componentes y nombres de tipos en PascalCase: `BikeForm`, `Bike`.
- Funciones, variables y propiedades en camelCase: `handleSubmit`, `bikeList`.
- Constantes fijas en UPPER_SNAKE_CASE: `STORAGE_KEY`.
- Archivos propios y clases CSS en kebab-case: `bike-form.tsx`, `bike-list`. Conservamos los nombres convencionales `App.tsx` y `main.tsx`.
- Sangría de cuatro espacios. Evita `any` y no desactives la comprobación estricta de tipos.
- Muestra errores y confirmaciones en la interfaz, no mediante ventanas `alert()`.

Crea `src/exercises`. En cada ejercicio indicaremos el archivo que debes crear y qué importación modificar en `App.tsx`.

---

## 1. Componentes, TSX y props

### 1.1. React y la interfaz declarativa

React es una biblioteca para construir interfaces a partir de componentes. Un componente funcional devuelve la descripción de una parte de la interfaz. Cuando cambian sus datos, React vuelve a calcular qué debe mostrarse y aplica los cambios necesarios al DOM.

No necesitamos buscar elementos con `document.getElementById()` para cambiar su contenido cada vez que ocurre un evento. La interfaz se obtiene a partir de los datos.

```text
                     ┌─────────────────┐
                     │ Datos / estado  │◄──────────┐
                     └────────┬────────┘           │
                              ▼                    │
                       Componente TSX              │
                              │                    │
                              ▼                    │
                       Interfaz visible ─── evento del usuario
```

### 1.2. ¿Qué es TSX?

JSX es una sintaxis que permite combinar expresiones de JavaScript y etiquetas que describen la interfaz. En TypeScript usamos archivos con extensión `.tsx` para escribir JSX.

```tsx
const availableBikes = 3 + 4;

const element = (
    <section>
        <h2>Inventario</h2>
        <p>Bicicletas disponibles: {availableBikes}</p>
    </section>
);
```

Algunas diferencias respecto de HTML:

| HTML | TSX |
| --- | --- |
| `<p class="success">Correcto</p>` | `<p className="success">Correcto</p>` |
| `<label for="brand">Marca</label>` | `<label htmlFor="brand">Marca</label>` |
| `<input type="text">` | `<input type="text" />` |
| Atributo de evento HTML | `onClick={handleClick}` |
| Texto fijo | Expresiones entre llaves: `{availableBikes}` |

Las etiquetas deben cerrarse. Si devuelves varios elementos hermanos, agrúpalos dentro de otro elemento o de un fragmento `<>...</>`. Los nombres de los componentes empiezan por mayúscula.

### 1.3. Ejercicio 1 — Cabecera del taller

Queremos mostrar el nombre del taller mediante un componente pequeño y reutilizable.

**Estructura inicial:**

```text
basic-react-ts-exercises/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    └── exercises/
        └── exercise-01.tsx
```

Sustituye el contenido de `index.html` de la raíz por:

```html
<!doctype html>
<html lang="es">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React con TypeScript — Taller de bicicletas</title>
</head>
<body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
</body>
</html>
```

**Archivo: `src/main.tsx`**

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const rootElement = document.getElementById("root");

if (rootElement === null) {
    throw new Error("Missing root element");
}

createRoot(rootElement).render(
    <StrictMode>
        <App />
    </StrictMode>
);
```

Aquí TypeScript nos obliga a considerar que `getElementById` podría devolver `null`. Tras el `if`, sabe que el valor es un elemento HTML. Este proceso se conoce como *narrowing* (estrechamiento de tipos).

`createRoot` monta React dentro del elemento raíz. `StrictMode` permite detectar algunos problemas durante el desarrollo; puede repetir renderizados y efectos como comprobación adicional.

**Archivo: `src/App.tsx`**

```tsx
import Exercise from "./exercises/exercise-01";

export default function App() {
    return <Exercise />;
}
```

**Archivo: `src/exercises/exercise-01.tsx`**

```tsx
type WorkshopHeaderProps = {
    name: string;
    location?: string;
};

function WorkshopHeader({ name, location = "Tenerife" }: WorkshopHeaderProps) {
    return (
        <header>
            <h2>{name}</h2>
            <p>Ubicación: {location}</p>
        </header>
    );
}

export default function Exercise01() {
    const WORKSHOP_NAME = "Pedal y Ruta";
    const AVAILABLE_BIKES = 4 + 3;

    return (
        <main>
            <h1>Ejercicio 1 — Componentes</h1>
            <WorkshopHeader name={WORKSHOP_NAME} />
            <p>Bicicletas disponibles: {AVAILABLE_BIKES}</p>
        </main>
    );
}
```

**Archivo: `src/index.css` (común para toda la unidad)**

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 16px;
    background: #edf2f7;
    color: #172635;
    font: 16px/1.5 system-ui, sans-serif;
}

main {
    max-width: 860px;
    margin: 16px auto;
    padding: 24px;
    background: white;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
}

h1 {
    margin-top: 0;
    line-height: 1.2;
}

form {
    display: grid;
    gap: 8px;
    max-width: 420px;
}

label {
    font-weight: 600;
}

input, button {
    font: inherit;
    padding: 8px 12px;
    border: 1px solid #64748b;
    border-radius: 6px;
}

input {
    width: 100%;
}

button {
    background: #e6eff9;
    color: #18395c;
    cursor: pointer;
}

button:hover {
    background: #d3e4f6;
}

button:focus-visible, input:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 2px;
}

button:disabled {
    opacity: .6;
    cursor: not-allowed;
}

.actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-block: 12px;
}

.success, .status-open {
    color: #166534;
    font-weight: bold;
}

.error, .status-closed {
    color: #b91c1c;
    font-weight: bold;
}

.error:empty, .success:empty {
    margin: 0;
}

.bike-list {
    list-style: none;
    padding: 0;
}

.bike-list li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    padding: 12px 0;
    border-bottom: 1px solid #cbd5e1;
}

@media (max-width: 600px) {
    main {
        padding: 16px;
    }
}
```

**Resultado esperado:** aparece el encabezado «Pedal y Ruta», la ubicación «Tenerife» y un total de siete bicicletas.

### 1.4. Analiza el código

- `WorkshopHeaderProps` describe qué datos recibe el componente.
- `name` es obligatorio; `location?` es opcional y tiene un valor por defecto.
- Las props permiten comunicar información desde el padre al hijo. El hijo no debe modificarlas.
- La anotación `: WorkshopHeaderProps` tipa el parámetro desestructurado.
- TypeScript infiere el tipo devuelto por el componente; no hace falta anotar el retorno de todas las funciones.

**Experimenta:** añade otro componente `<WorkshopHeader name="Bicis Norte" location="La Laguna" />`. A continuación prueba, de manera temporal, a pasar `name={123}` o a omitir `name`: el editor debe señalar un error. Corrige el código antes de avanzar.

---

## 2. Estado y eventos

### 2.1. El hook useState

Las props se reciben del padre. El estado, en cambio, es información que React conserva entre renderizados y que el componente puede actualizar.

```tsx
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button type="button" onClick={() => setCount(previous => previous + 1)}>
            Pulsaciones: {count}
        </button>
    );
}
```

TypeScript infiere que `count` es un número. Cuando el tipo no puede deducirse completamente, podemos escribirlo entre los signos `< >`:

```tsx
type WorkshopStatus = "open" | "closed";

const [status, setStatus] = useState<WorkshopStatus>("closed");
```

El setter solicita una actualización. El estado que se lee dentro del manejador sigue siendo el del renderizado actual. Si el siguiente valor depende del anterior, usa una función actualizadora.

Los hooks deben llamarse en el nivel superior del componente (no dentro de bucles, condicionales ni manejadores).

### 2.2. Tipado de eventos

React proporciona tipos de eventos adecuados al elemento que los produce:

| Evento | Tipo habitual |
| --- | --- |
| `onClick` de un botón | `MouseEvent<HTMLButtonElement>` |
| `onChange` de un input | `ChangeEvent<HTMLInputElement>` |
| `onSubmit` de un formulario | `SyntheticEvent<HTMLFormElement, SubmitEvent>` |
| `onChange` de un select | `ChangeEvent<HTMLSelectElement>` |

Importaremos estos tipos desde React cuando los necesitemos. En `onSubmit`, React envuelve el evento nativo `SubmitEvent` en un `SyntheticEvent`. Para manejadores definidos directamente en JSX, el editor suele inferir el tipo.

```tsx
import type { MouseEvent } from "react";

function handleClick(event: MouseEvent<HTMLButtonElement>) {
    console.log(event.currentTarget.textContent);
}
```

`import type` indica que la importación solo se necesita durante la comprobación de tipos. Usaremos habitualmente `currentTarget` para acceder al elemento donde se registró el manejador.

No confundas `onClick={handleClick}` con `onClick={handleClick()}`: la primera forma entrega la función; la segunda intenta ejecutarla durante el renderizado.

### 2.3. Ejercicio 2 — Abrir y cerrar el taller

**Archivo: `src/exercises/exercise-02.tsx`**

```tsx
import { useState } from "react";

type WorkshopStatus = "open" | "closed";

export default function Exercise02() {
    const [status, setStatus] = useState<WorkshopStatus>("closed");
    const [visits, setVisits] = useState(0);

    function toggleStatus() {
        setStatus(previous => previous === "open" ? "closed" : "open");
    }

    function registerVisit() {
        setVisits(previous => previous + 1);
    }

    const isOpen = status === "open";

    return (
        <main>
            <h1>Ejercicio 2 — Estado y eventos</h1>
            <p className={isOpen ? "status-open" : "status-closed"}>
                Taller {isOpen ? "abierto" : "cerrado"}
            </p>
            <p>Visitas registradas: {visits}</p>
            <div className="actions">
                <button type="button" onClick={toggleStatus}>
                    {isOpen ? "Cerrar taller" : "Abrir taller"}
                </button>
                <button type="button" onClick={registerVisit} disabled={!isOpen}>
                    Registrar visita
                </button>
                <button type="button" onClick={() => setVisits(0)}>
                    Reiniciar contador
                </button>
            </div>
        </main>
    );
}
```

Cambia la primera línea de `src/App.tsx`:

```tsx
import Exercise from "./exercises/exercise-02";
```

| Acción | Resultado esperado |
| --- | --- |
| Cargar la página | Taller cerrado y 0 visitas |
| Abrir taller | Texto verde y botón de visitas habilitado |
| Registrar dos visitas | Contador igual a 2 |
| Cerrar taller | Registro de visitas deshabilitado |
| Reiniciar contador | Vuelve a 0 |

Al cambiar `status`, React recalcula tanto el texto como la clase CSS y el atributo `disabled`. No hemos llamado a `classList` ni hemos modificado el DOM manualmente.

**Practica:** añade un botón para restar una visita sin permitir números negativos. Comprueba que `setStatus("waiting")` produciría un error de tipos.

---

## 3. Formularios controlados y validación

### 3.1. ¿Qué significa que un campo esté controlado?

En un campo de texto controlado por React, la propiedad `value` se obtiene del estado. Cada cambio del usuario provoca un evento y el manejador actualiza ese estado.

```text
Estado brand ── value ──► input
     ▲                      │
     └── setBrand ◄── onChange
```

Incluso un input con `type="number"` devuelve su valor textual mediante `currentTarget.value`. La conversión a número y la validación deben ser explícitas.

### 3.2. Ejercicio 3 — Validar una marca

**Archivo: `src/exercises/exercise-03.tsx`**

```tsx
import { useState } from "react";
import type { ChangeEvent, SyntheticEvent } from "react";

type Feedback = {
    kind: "success" | "error";
    text: string;
};

export default function Exercise03() {
    const [brand, setBrand] = useState("");
    const [feedback, setFeedback] = useState<Feedback | null>(null);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setBrand(event.currentTarget.value);
        setFeedback(null);
    }

    function handleSubmit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
        event.preventDefault();

        const cleanBrand = brand.trim();

        if (cleanBrand.length < 2) {
            setFeedback({
                kind: "error",
                text: "Introduce una marca de al menos dos caracteres."
            });
            return;
        }

        setFeedback({
            kind: "success",
            text: "Marca registrada: " + cleanBrand
        });
        setBrand("");
    }

    return (
        <main>
            <h1>Ejercicio 3 — Formularios</h1>
            <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="brand-input">Marca de la bicicleta</label>
                <input
                    id="brand-input"
                    name="brand"
                    type="text"
                    value={brand}
                    onChange={handleChange}
                    required
                    aria-invalid={feedback?.kind === "error"}
                    aria-describedby="brand-error"
                />
                <button type="submit">Registrar</button>
                <p id="brand-error" className="error" role="alert">
                    {feedback?.kind === "error" ? feedback.text : ""}
                </p>
                <p className="success" role="status">
                    {feedback?.kind === "success" ? feedback.text : ""}
                </p>
            </form>
        </main>
    );
}
```

**En `src/App.tsx`:**

```tsx
import Exercise from "./exercises/exercise-03";
```

### 3.3. Analiza el código

1. `ChangeEvent<HTMLInputElement>` permite consultar el valor del campo con seguridad.
2. `SyntheticEvent<HTMLFormElement, SubmitEvent>` tipa el evento de React y su evento nativo de envío. `preventDefault()` evita el envío convencional.
3. `Feedback | null` expresa que inicialmente no existe un mensaje. El operador `?.` evita acceder a propiedades cuando el valor es nulo.
4. `noValidate` desactiva la validación automática para practicar nuestra propia lógica.
5. Los mensajes se presentan junto al formulario. Los atributos ARIA ayudan a comunicar el error y los cambios de estado.

| Entrada | Comportamiento esperado |
| --- | --- |
| Vacío | Error |
| Solo espacios | Error |
| A | Error |
| Orbea | Confirmación y campo vacío |
| Dos o más caracteres rodeados de espacios | Confirmación con el texto limpio |

**Practica:** añade una validación de longitud máxima de 30 caracteres.

> TypeScript no impide que alguien introduzca un texto vacío. Las reglas funcionales requieren validación en tiempo de ejecución. Si más adelante existe un servidor, este también deberá validar los datos.

---

## 4. Colecciones tipadas y operaciones CRUD

### 4.1. Modelo de datos

Nuestro taller necesita gestionar bicicletas. Crearemos un tipo compartido por los ejercicios 4, 5 y 6.

Crea la carpeta `src/types` y el siguiente archivo.

**Archivo: `src/types/bike.ts`**

```ts
export type Bike = {
    id: string;
    brand: string;
    model: string;
    price: number;
};

export type BikeInput = Omit<Bike, "id">;
```

`Omit` construye un nuevo tipo a partir de otro excluyendo ciertas propiedades. `BikeInput` representa los datos de una bicicleta antes de asignarle un identificador.

Crea también `src/data`.

**Archivo: `src/data/initial-bikes.ts`**

```ts
import type { Bike } from "../types/bike";

export const INITIAL_BIKES: Bike[] = [
    { id: "bike-1", brand: "Orbea", model: "Alma", price: 850 },
    { id: "bike-2", brand: "Trek", model: "Marlin", price: 690 },
    { id: "bike-3", brand: "Giant", model: "Talon", price: 720 }
];
```

Un objeto JavaScript no es lo mismo que su representación JSON. Aquí tienes el equivalente JSON de un registro:

```json
{
    "id": "bike-1",
    "brand": "Orbea",
    "model": "Alma",
    "price": 850
}
```

Dentro de un componente podemos guardar el array de objetos así:

```tsx
const [bikes, setBikes] = useState<Bike[]>(INITIAL_BIKES);
```

Con un array vacío, escribe el tipo explícitamente: `useState<Bike[]>([])`. Sin él, TypeScript puede inferir un tipo demasiado restrictivo.

### 4.2. Métodos de arrays

CRUD son las cuatro operaciones básicas sobre los datos:

| Operación | Método o expresión habitual |
| --- | --- |
| Create (crear) | `setBikes(previous => [...previous, newBike])` |
| Read (leer) | `map()`, `find()`, `filter()` |
| Update (actualizar) | `map()` y copia del objeto |
| Delete (eliminar) | `filter()` |

**Buscar** una bicicleta por identificador:

```ts
const foundBike = bikes.find(bike => bike.id === "bike-1");

if (foundBike !== undefined) {
    console.log(foundBike.model);
}
```

El resultado de `find` es `Bike | undefined`: una búsqueda puede no encontrar ningún resultado.

**Actualizar** el precio:

```ts
setBikes(previous => previous.map(bike =>
    bike.id === "bike-1" ? { ...bike, price: 900 } : bike
));
```

**Eliminar** una bicicleta:

```ts
setBikes(previous => previous.filter(bike => bike.id !== "bike-1"));
```

> Trabaja con copias al modificar el estado. No hagas `bikes.push(newBike)` o `bikes[0].price = 100`. React necesita recibir la colección actualizada mediante el setter. Métodos como `sort()` y `reverse()` también modifican el array; úsalos sobre una copia.

### 4.3. Listas y claves

```tsx
<ul>
    {bikes.map(bike => (
        <li key={bike.id}>
            {bike.brand} {bike.model} — {bike.price} €
        </li>
    ))}
</ul>
```

Cada elemento hermano de una lista necesita una clave estable. Usaremos el identificador de la bicicleta, no su posición en el array. No generes la clave dentro del renderizado.

### 4.4. Ejercicio 4 — Inventario completo en memoria

Crearemos una interfaz con buscador, formulario de alta y edición, y botones de eliminación. El formulario guardará el precio como texto hasta el momento de validarlo.

**Archivo: `src/exercises/exercise-04.tsx`**

```tsx
import { useState } from "react";
import type { SyntheticEvent } from "react";
import type { Bike, BikeInput } from "../types/bike";
import { INITIAL_BIKES } from "../data/initial-bikes";

export default function Exercise04() {
    const [bikes, setBikes] = useState<Bike[]>(INITIAL_BIKES);
    const [search, setSearch] = useState("");
    const [brand, setBrand] = useState("");
    const [model, setModel] = useState("");
    const [priceText, setPriceText] = useState("");
    const [editingId, setEditingId] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const query = search.trim().toLowerCase();
    const visibleBikes = bikes.filter(bike =>
        (bike.brand + " " + bike.model).toLowerCase().includes(query)
    );

    function resetForm() {
        setBrand("");
        setModel("");
        setPriceText("");
        setEditingId(null);
        setError("");
    }

    function handleSubmit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
        event.preventDefault();
        setMessage("");

        const price = Number(priceText);

        if (!brand.trim() || !model.trim() ||
            !priceText.trim() || !Number.isFinite(price) || price <= 0) {
            setError("Introduce marca, modelo y un precio mayor que cero.");
            return;
        }

        const input: BikeInput = {
            brand: brand.trim(),
            model: model.trim(),
            price
        };

        if (editingId === null) {
            const newBike: Bike = { id: crypto.randomUUID(), ...input };
            setBikes(previous => [...previous, newBike]);
            setMessage("Bicicleta añadida.");
        } else {
            setBikes(previous => previous.map(bike =>
                bike.id === editingId ? { ...bike, ...input } : bike
            ));
            setMessage("Bicicleta actualizada.");
        }

        resetForm();
    }

    function startEditing(bike: Bike) {
        setEditingId(bike.id);
        setBrand(bike.brand);
        setModel(bike.model);
        setPriceText(String(bike.price));
        setError("");
        setMessage("");
    }

    function deleteBike(id: string) {
        setBikes(previous => previous.filter(bike => bike.id !== id));

        if (editingId === id) {
            resetForm();
        }

        setMessage("Bicicleta eliminada.");
    }

    return (
        <main>
            <h1>Ejercicio 4 — Inventario</h1>
            <h2>{editingId === null ? "Nueva bicicleta" : "Editar bicicleta"}</h2>

            <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="brand">Marca</label>
                <input id="brand" value={brand}
                    onChange={event => setBrand(event.currentTarget.value)} required />

                <label htmlFor="model">Modelo</label>
                <input id="model" value={model}
                    onChange={event => setModel(event.currentTarget.value)} required />

                <label htmlFor="price">Precio (€)</label>
                <input id="price" type="number" min="0" step="any"
                    value={priceText} required
                    onChange={event => setPriceText(event.currentTarget.value)} />

                <button type="submit">
                    {editingId === null ? "Añadir" : "Guardar cambios"}
                </button>

                {editingId !== null && (
                    <button type="button" onClick={resetForm}>Cancelar edición</button>
                )}
                <p className="error" role="alert">{error}</p>
            </form>
            <p className="success" role="status">{message}</p>

            <h2>Inventario ({bikes.length})</h2>
            <label htmlFor="search">Buscar por marca o modelo</label>
            <input id="search" value={search}
                onChange={event => setSearch(event.currentTarget.value)} />

            {visibleBikes.length === 0 && <p>No se encontraron bicicletas.</p>}

            <ul className="bike-list">
                {visibleBikes.map(bike => (
                    <li key={bike.id}>
                        <span>{bike.brand} {bike.model} — {bike.price.toFixed(2)} €</span>
                        <div className="actions">
                            <button type="button" onClick={() => startEditing(bike)}>
                                Editar
                            </button>
                            <button type="button" onClick={() => deleteBike(bike.id)}>
                                Eliminar
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </main>
    );
}
```

**En `src/App.tsx`:**

```tsx
import Exercise from "./exercises/exercise-04";
```

### 4.5. Comprueba el funcionamiento

| Prueba | Resultado esperado |
| --- | --- |
| Primera carga | Tres bicicletas |
| Buscar «TREK» | Solo aparece la Trek |
| Borrar la búsqueda | Vuelven todos los registros |
| Añadir Specialized, Rockhopper, 799 | Aparece un cuarto registro |
| Editar su precio a 750 | Se actualiza sin crear un registro adicional |
| Intentar precio vacío, 0 o -20 | Aparece un error |
| Eliminar una bicicleta | Desaparece de la colección |
| Recargar la página | Volvemos al inventario inicial |

La lista filtrada es información derivada de `bikes` y `search`. No guardamos otro estado para ella ni usamos un efecto para sincronizarlo.

**Practica:** calcula el valor total del inventario mediante `reduce()`. Añade un texto con el importe y comprueba que cambia tras una edición o eliminación.

---

## 5. Persistencia con localStorage y useEffect

### 5.1. El problema

En el ejercicio 4 los datos existen en memoria: si recargamos la página, React vuelve a inicializar su estado. Queremos que el navegador conserve las bicicletas.

`localStorage` ofrece almacenamiento de cadenas asociado al origen de la web. No es una base de datos ni un sistema de autenticación. Puede estar bloqueado o quedarse sin espacio, y el usuario puede borrar su contenido.

```ts
localStorage.setItem("workshop-name", "Pedal y Ruta");

const savedName = localStorage.getItem("workshop-name");
// string | null

localStorage.removeItem("workshop-name");
```

### 5.2. Serializar, recuperar y validar

```ts
const serialized = JSON.stringify(INITIAL_BIKES);
const parsed: unknown = JSON.parse(serialized);
```

`JSON.stringify` transforma un valor compatible en texto JSON. `JSON.parse` puede lanzar una excepción si el texto no es JSON válido y no comprueba que tenga nuestro modelo de datos.

Sería tentador escribir `JSON.parse(raw) as Bike[]`. Sin embargo, esa aserción no valida nada. Utilizaremos `unknown` y una función que comprueba las propiedades.

Crea la carpeta `src/utils`.

**Archivo: `src/utils/bike-storage.ts`**

```ts
import type { Bike } from "../types/bike";
import { INITIAL_BIKES } from "../data/initial-bikes";

const STORAGE_KEY = "pedal-y-ruta.bikes.v1";

function isBike(value: unknown): value is Bike {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    if (!("id" in value) || !("brand" in value) ||
        !("model" in value) || !("price" in value)) {
        return false;
    }

    return typeof value.id === "string" && value.id.trim() !== "" &&
        typeof value.brand === "string" && value.brand.trim() !== "" &&
        typeof value.model === "string" && value.model.trim() !== "" &&
        typeof value.price === "number" &&
        Number.isFinite(value.price) && value.price > 0;
}

function isBikeArray(value: unknown): value is Bike[] {
    if (!Array.isArray(value) || !value.every(isBike)) {
        return false;
    }

    const ids = new Set(value.map(bike => bike.id));
    return ids.size === value.length;
}

export function loadBikes(): Bike[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (raw === null) {
            return INITIAL_BIKES;
        }

        const parsed: unknown = JSON.parse(raw);

        return isBikeArray(parsed) ? parsed : INITIAL_BIKES;
    } catch (error) {
        console.warn("Could not load stored bikes", error);
        return INITIAL_BIKES;
    }
}

export function saveBikes(bikes: Bike[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bikes));
}
```

El tipo de retorno `value is Bike` convierte `isBike` en un predicado de tipo. Si devuelve verdadero, TypeScript puede tratar ese valor como una bicicleta.

Diferenciamos entre una colección vacía válida (`[]`) y datos no válidos. Si se borran todas las bicicletas, el inventario debe permanecer vacío tras recargar.

En este ejemplo didáctico, si los datos guardados no se pueden leer o validar, se restaura el inventario inicial; el siguiente guardado puede reemplazar los datos dañados. Una aplicación real debería plantear una recuperación que conserve una copia para el usuario.

### 5.3. useEffect y el inicializador perezoso

`useEffect` permite sincronizar un componente con algo externo a React, como el almacenamiento del navegador.

```tsx
const [bikes, setBikes] = useState<Bike[]>(loadBikes);

useEffect(() => {
    saveBikes(bikes);
}, [bikes]);
```

- Pasamos la referencia `loadBikes` a `useState`, no el resultado de llamarla. React usa esta función para obtener el estado inicial.
- La dependencia `[bikes]` hace que el efecto se ejecute después de montar el componente y cuando cambie la referencia de la colección.
- En desarrollo, StrictMode puede repetir la ejecución para detectar problemas; escribiremos una operación de guardado que pueda repetirse sin duplicar registros.

No utilices `useEffect` para valores que puedes obtener a partir de props o estado durante el renderizado.

### 5.4. Ejercicio 5 — Añadir persistencia al CRUD

Copia `src/exercises/exercise-04.tsx` en un archivo nuevo llamado `src/exercises/exercise-05.tsx`. Así mantendrás la versión anterior como ejercicio independiente.

Realiza estos cuatro cambios. El resto del código queda igual al ejercicio 4.

**1. Sustituye las importaciones iniciales por:**

```tsx
import { useEffect, useState } from "react";
import type { SyntheticEvent } from "react";
import type { Bike, BikeInput } from "../types/bike";
import { loadBikes, saveBikes } from "../utils/bike-storage";
```

**2. Cambia la declaración inicial del componente y su primer estado:**

```tsx
export default function Exercise05() {
    const [bikes, setBikes] = useState<Bike[]>(loadBikes);
```

**3. Inmediatamente después de la declaración de todos los estados añade:**

```tsx
    useEffect(() => {
        try {
            saveBikes(bikes);
        } catch (error) {
            console.warn("Could not save bikes", error);
        }
    }, [bikes]);
```

**4. Sustituye el título del JSX:**

```tsx
<h1>Ejercicio 5 — Inventario persistente</h1>
```

**En `src/App.tsx`:**

```tsx
import Exercise from "./exercises/exercise-05";
```

### 5.5. Pruebas de persistencia

1. Añade una bicicleta y recarga: sigue apareciendo.
2. Cambia su precio y recarga: se conserva el nuevo precio.
3. Elimina todas las bicicletas y recarga: el inventario sigue vacío.
4. Abre las herramientas para desarrolladores del navegador, busca Almacenamiento local (Application / Storage), selecciona el origen de tu proyecto y comprueba el valor de `pedal-y-ruta.bikes.v1`.
5. Cambia temporalmente el valor por un texto JSON no válido y recarga: se recupera el inventario inicial.
6. Repite con un JSON válido, pero de estructura incorrecta, por ejemplo `[{"price":"gratis"}]`: también se restaura la colección inicial.
7. Para reiniciar manualmente, elimina la clave de almacenamiento y recarga la página.

> No borres todo el almacenamiento del navegador para reiniciar un ejercicio: elimina únicamente la clave creada por esta aplicación. No guardes contraseñas ni datos sensibles en localStorage.

---

## 6. Módulos y componentes reutilizables

### 6.1. ¿Por qué separar una aplicación?

El componente anterior realiza muchas tareas: maneja el formulario, controla la colección, presenta la lista, filtra y persiste. Separaremos cada responsabilidad en un archivo.

```text
src/
├── App.tsx
├── main.tsx
├── index.css
├── types/
│   └── bike.ts
├── data/
│   └── initial-bikes.ts
├── utils/
│   └── bike-storage.ts
├── components/
│   ├── bike-form.tsx
│   └── bike-list.tsx
└── exercises/
    ├── exercise-01.tsx
    ├── exercise-02.tsx
    ├── exercise-03.tsx
    ├── exercise-04.tsx
    ├── exercise-05.tsx
    └── exercise-06.tsx
```

Los archivos de tipos, datos iniciales y almacenamiento ya están creados. Crea ahora la carpeta `src/components`.

La comunicación será la siguiente:

```text
                 Exercise06 (padre)
            estado: bikes, editingBike, search
                    │           ▲
            props   │           │ callbacks
             ┌──────┴──────┐    │
             ▼             ▼    │
          BikeForm      BikeList
        datos escritos   resultados
         y validación    y botones
```

El padre mantiene el inventario y define las operaciones CRUD. La lista informa de las acciones mediante funciones recibidas por props. El formulario comunica los datos validados mediante otra función.

### 6.2. Formulario reutilizable

**Archivo: `src/components/bike-form.tsx`**

```tsx
import { useState } from "react";
import type { SyntheticEvent } from "react";
import type { Bike, BikeInput } from "../types/bike";

type BikeFormProps = {
    initialBike: Bike | null;
    onSave: (input: BikeInput) => void;
    onCancel: () => void;
};

export default function BikeForm({ initialBike, onSave, onCancel }: BikeFormProps) {
    const [brand, setBrand] = useState(initialBike?.brand ?? "");
    const [model, setModel] = useState(initialBike?.model ?? "");
    const [priceText, setPriceText] = useState(
        initialBike === null ? "" : String(initialBike.price)
    );
    const [error, setError] = useState("");

    function handleSubmit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
        event.preventDefault();
        const price = Number(priceText);

        if (!brand.trim() || !model.trim() ||
            !priceText.trim() || !Number.isFinite(price) || price <= 0) {
            setError("Introduce marca, modelo y un precio mayor que cero.");
            return;
        }

        const input: BikeInput = {
            brand: brand.trim(),
            model: model.trim(),
            price
        };

        onSave(input);
        setBrand("");
        setModel("");
        setPriceText("");
        setError("");
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="brand">Marca</label>
            <input id="brand" value={brand}
                onChange={event => setBrand(event.currentTarget.value)} required />
            <label htmlFor="model">Modelo</label>
            <input id="model" value={model}
                onChange={event => setModel(event.currentTarget.value)} required />
            <label htmlFor="price">Precio (€)</label>
            <input id="price" type="number" value={priceText}
                min="0" step="any" required
                onChange={event => setPriceText(event.currentTarget.value)} />
            <button type="submit">
                {initialBike === null ? "Añadir" : "Guardar cambios"}
            </button>
            {initialBike !== null && (
                <button type="button" onClick={onCancel}>Cancelar edición</button>
            )}
            <p className="error" role="alert">{error}</p>
        </form>
    );
}
```

Fíjate en que `onSave` no es un dato de texto o un número, sino una función. Su firma exige que el argumento sea `BikeInput`. El formulario no necesita saber cómo se almacena el inventario.

### 6.3. Lista reutilizable

**Archivo: `src/components/bike-list.tsx`**

```tsx
import type { Bike } from "../types/bike";

type BikeListProps = {
    bikes: Bike[];
    onEdit: (bike: Bike) => void;
    onDelete: (id: string) => void;
};

export default function BikeList({ bikes, onEdit, onDelete }: BikeListProps) {
    if (bikes.length === 0) {
        return <p>No hay bicicletas que coincidan con la búsqueda.</p>;
    }

    return (
        <ul className="bike-list">
            {bikes.map(bike => (
                <li key={bike.id}>
                    <span>{bike.brand} {bike.model} — {bike.price.toFixed(2)} €</span>
                    <div className="actions">
                        <button type="button" onClick={() => onEdit(bike)}>
                            Editar
                        </button>
                        <button type="button" onClick={() => onDelete(bike.id)}>
                            Eliminar
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}
```

Al pulsar Editar, la lista comunica al padre el objeto seleccionado. Al pulsar Eliminar, solo necesita enviar el identificador.

### 6.4. Ejercicio 6 — Integrar los componentes

**Archivo: `src/exercises/exercise-06.tsx`**

```tsx
import { useEffect, useState } from "react";
import type { Bike, BikeInput } from "../types/bike";
import { loadBikes, saveBikes } from "../utils/bike-storage";
import BikeForm from "../components/bike-form";
import BikeList from "../components/bike-list";

export default function Exercise06() {
    const [bikes, setBikes] = useState<Bike[]>(loadBikes);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        try {
            saveBikes(bikes);
        } catch (error) {
            console.warn("Could not save bikes", error);
        }
    }, [bikes]);

    const editingBike = bikes.find(bike => bike.id === editingId) ?? null;
    const query = search.trim().toLowerCase();

    const visibleBikes = bikes.filter(bike =>
        (bike.brand + " " + bike.model).toLowerCase().includes(query)
    );

    function handleSave(input: BikeInput) {
        if (editingId === null) {
            const newBike: Bike = { id: crypto.randomUUID(), ...input };
            setBikes(previous => [...previous, newBike]);
            setMessage("Bicicleta añadida.");
        } else {
            setBikes(previous => previous.map(bike =>
                bike.id === editingId ? { ...bike, ...input } : bike
            ));
            setMessage("Bicicleta actualizada.");
        }

        setEditingId(null);
    }

    function handleEdit(bike: Bike) {
        setEditingId(bike.id);
        setMessage("");
    }

    function handleDelete(id: string) {
        setBikes(previous => previous.filter(bike => bike.id !== id));

        if (editingId === id) {
            setEditingId(null);
        }

        setMessage("Bicicleta eliminada.");
    }

    function handleCancel() {
        setEditingId(null);
        setMessage("");
    }

    return (
        <main>
            <h1>Ejercicio 6 — Inventario del taller</h1>
            <h2>{editingBike === null ? "Nueva bicicleta" : "Editar bicicleta"}</h2>

            <BikeForm
                key={editingBike === null ? "new" : "edit-" + editingBike.id}
                initialBike={editingBike}
                onSave={handleSave}
                onCancel={handleCancel}
            />
            <p className="success" role="status">{message}</p>

            <h2>Inventario ({bikes.length})</h2>
            <label htmlFor="search">Buscar por marca o modelo</label>
            <input id="search" value={search}
                onChange={event => setSearch(event.currentTarget.value)} />

            <BikeList
                bikes={visibleBikes}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </main>
    );
}
```

**En `src/App.tsx`:**

```tsx
import Exercise from "./exercises/exercise-06";

export default function App() {
    return <Exercise />;
}
```

### 6.5. Analiza el resultado

- `BikeForm` es responsable de los campos controlados y de validar la entrada.
- `BikeList` se ocupa exclusivamente de mostrar los registros y avisar de las acciones del usuario.
- `Exercise06` mantiene la fuente de verdad del inventario y las operaciones CRUD.
- `bike-storage.ts` contiene la lógica de persistencia.
- El tipo `Bike` se declara una sola vez y se importa desde los archivos que lo utilizan.

¿Por qué hemos añadido `key` al formulario? Cuando cambia de una bicicleta a otra, o de modo edición a modo alta, queremos inicializar sus campos de nuevo. La clave identifica la instancia del formulario. Si cambia, React crea un nuevo formulario con el estado inicial apropiado. Para el modo alta repetido, el propio formulario limpia sus campos al guardar.

Si el almacenamiento no está disponible, los ejercicios 5 y 6 conservan los cambios en memoria mientras la página está abierta y escriben un aviso en la consola. En una aplicación real conviene informar también de este fallo al usuario.

El ejercicio 5 y el 6 comparten la misma clave de almacenamiento a propósito: podrás seguir trabajando con tu inventario anterior.

**Validación final:** repite todas las pruebas CRUD y de persistencia. Edita una bicicleta y, sin guardar, selecciona otra distinta. El formulario debe mostrar los datos correctos. Cancela y comprueba que vuelve al modo alta.

---

## 7. Comprueba lo aprendido

### 7.1. Equivalencias entre JavaScript y React con TypeScript

| JavaScript básico | React con TypeScript |
| --- | --- |
| Seleccionar elementos para actualizar texto | Declarar JSX con expresiones de estado |
| Eventos con `addEventListener` | Props de eventos: `onClick`, `onChange`, `onSubmit` |
| Variable mutable | `useState<T>()` y setter |
| Acceder a un campo del DOM | Input controlado por estado |
| Objeto sin modelo explícito | `type` o `interface` |
| Modificar un array mediante `push` | Crear otro array con spread y un setter |
| Crear nodos de una lista | `map()` con claves estables |
| Datos JSON sin comprobación | `unknown` y validación de estructura |
| Guardar datos después de cada operación | Sincronización con `useEffect` |
| Funciones importadas desde módulos | Componentes, funciones y tipos importados |

### 7.2. Actividad de ampliación — Gestión de las reparaciones

Amplía el ejercicio 6. El taller quiere controlar las reparaciones de cada bicicleta.

Requisitos mínimos:

1. Añade al modelo de bicicleta un estado `RepairStatus` con los valores `"pending"`, `"in-progress"` y `"ready"`.
2. Introduce el estado mediante un `select` controlado en el formulario. Muestra las etiquetas en español.
3. Presenta el estado de cada bicicleta en la lista y añade un filtro por él.
4. Muestra el número de reparaciones pendientes y el valor total del inventario.
5. Adapta la función de validación del almacenamiento al nuevo modelo; define datos iniciales compatibles.
6. Usa una nueva clave de almacenamiento (`pedal-y-ruta.bikes.v2`) para este ejercicio o implementa una migración de los registros anteriores.
7. Mantén los componentes separados y evita el uso de `any`.

Puedes añadir también ordenación por precio, confirmación integrada antes de eliminar, o exportación del inventario como JSON.

### 7.3. Preguntas de repaso

<details>
<summary>1. ¿Cuál es la diferencia entre props y estado?</summary>

Las props llegan desde el padre y se tratan como datos de solo lectura. El estado se conserva entre renderizados y se actualiza mediante su setter.

</details>

<details>
<summary>2. ¿Por qué usar Bike[] en useState si empezamos con []?</summary>

Porque el array vacío no aporta información suficiente para deducir el tipo de los futuros elementos. La anotación indica qué objetos se pueden almacenar.

</details>

<details>
<summary>3. ¿Por qué find obliga a comprobar undefined?</summary>

Porque puede no existir ningún elemento que cumpla el criterio de búsqueda.

</details>

<details>
<summary>4. ¿Por qué no se modifica directamente el array de estado?</summary>

Trabajar con copias y el setter mantiene la coherencia de los renderizados y evita mutar el estado anterior.

</details>

<details>
<summary>5. ¿Por qué Number("") puede causar un error en la validación?</summary>

Porque JavaScript convierte la cadena vacía en cero. Conviene comprobar expresamente que hay texto introducido, además de validar el número.

</details>

<details>
<summary>6. ¿Por qué JSON.parse(raw) as Bike[] no es una validación?</summary>

Porque una aserción de TypeScript no comprueba el contenido al ejecutar el programa. Necesitamos comprobar el valor y las propiedades en tiempo de ejecución.

</details>

<details>
<summary>7. ¿Cuándo cambia el efecto con la dependencia [bikes]?</summary>

Se ejecuta después del montaje inicial y tras los renderizados en los que cambia la referencia de bikes. StrictMode puede realizar una comprobación adicional durante el desarrollo.

</details>

### 7.4. Lista de comprobación

- [ ] He creado el proyecto con la plantilla `react-ts`.
- [ ] Sé diferenciar un fichero `.ts` de un fichero `.tsx`.
- [ ] Mis componentes usan props tipadas.
- [ ] Entiendo la inferencia de tipos y los genéricos de `useState`.
- [ ] Sé manejar eventos e inputs controlados.
- [ ] Valido los datos antes de modificar el inventario.
- [ ] Realizo las cuatro operaciones CRUD sin mutar el estado.
- [ ] Uso claves estables en las listas.
- [ ] Recupero y compruebo los datos de localStorage.
- [ ] El inventario se conserva al recargar, incluso si está vacío.
- [ ] Mis componentes están divididos según su responsabilidad.
- [ ] He ejecutado `npx tsc --noEmit -p tsconfig.app.json` y `npm run build` sin errores.

### 7.5. Errores habituales

| Error o síntoma | Qué revisar |
| --- | --- |
| `Type 'number' is not assignable to type 'string'` | Estás pasando un tipo de dato distinto del declarado |
| `Property ... does not exist` | Revisa el nombre de la propiedad y su tipo |
| `Object is possibly 'null' / 'undefined'` | Comprueba si hay un valor antes de usarlo, o proporciona uno por defecto |
| `Argument ... is not assignable to parameter of type 'never'` | Tipifica explícitamente el array vacío |
| La página no reacciona al cambiar datos | Utiliza el setter y crea una nueva colección |
| El campo no permite escribir | Verifica que `value` y `onChange` están conectados al mismo estado |
| El formulario recarga la página | Revisa que `onSubmit` llama a `preventDefault()` |
| React avisa de claves de lista | Añade `key={bike.id}` y verifica que no se repiten identificadores |
| Los datos no se conservan | Revisa la clave, el origen y los posibles avisos de almacenamiento |
| Error al importar un tipo con verbatimModuleSyntax | Utiliza `import type { ... }` para los tipos |

---

## 8. Referencias

- Apuntes de partida: [Apuntes-LND — React básico con JavaScript](https://github.com/tcrurav/Apuntes-LND/blob/main/react/LND-UT2-React-Basico.md). Estructura didáctica de referencia; los ejemplos de esta unidad están redactados para TypeScript.
- [React — Aprender React](https://react.dev/learn)
- [React — Usar TypeScript](https://react.dev/learn/typescript)
- [React — useState](https://react.dev/reference/react/useState)
- [React — Actualizar arrays en el estado](https://react.dev/learn/updating-arrays-in-state)
- [React — useEffect](https://react.dev/reference/react/useEffect)
- [TypeScript — Tipos cotidianos](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [TypeScript — Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Vite — Getting Started](https://vite.dev/guide/)
- [MDN — localStorage](https://developer.mozilla.org/es/docs/Web/API/Window/localStorage)

