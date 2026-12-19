export default function BikeForm({
    formData, editingId, error, onChange, onSubmit, onCancel
}) {
    return (
        <form onSubmit={onSubmit} noValidate>
            <h2>{editingId === null ? "Nueva bicicleta" : "Editar bicicleta"}</h2>
            <label htmlFor="brand-input">Marca:</label>
            <input id="brand-input" name="brand" type="text"
                value={formData.brand} onChange={onChange} required />

            <label htmlFor="model-input">Modelo:</label>
            <input id="model-input" name="model" type="text"
                value={formData.model} onChange={onChange} required />

            <label htmlFor="price-input">Precio (€):</label>
            <input id="price-input" name="price" type="number" step="any"
                value={formData.price} onChange={onChange} required />

            <div className="button-group">
                <button type="submit">
                    {editingId === null ? "Añadir" : "Guardar cambios"}
                </button>
                {editingId !== null && (
                    <button type="button" onClick={onCancel}>Cancelar</button>
                )}
            </div>

            <p className="error" role="alert">{error}</p>
        </form>
    );
}
