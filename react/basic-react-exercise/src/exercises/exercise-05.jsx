import { useEffect, useState } from "react";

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

const EMPTY_FORM = { brand: "", model: "", price: "" };

export default function Exercise05() {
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
            <h1>Ejercicio 5</h1>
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
