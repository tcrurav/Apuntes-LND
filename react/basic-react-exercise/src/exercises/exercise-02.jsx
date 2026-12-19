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
