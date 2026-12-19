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
