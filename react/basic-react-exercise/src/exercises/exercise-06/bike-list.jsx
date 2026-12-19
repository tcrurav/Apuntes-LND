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
