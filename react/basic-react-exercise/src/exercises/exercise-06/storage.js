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
