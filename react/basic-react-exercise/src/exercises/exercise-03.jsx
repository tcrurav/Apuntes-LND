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
