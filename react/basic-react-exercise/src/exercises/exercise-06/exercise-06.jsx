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
