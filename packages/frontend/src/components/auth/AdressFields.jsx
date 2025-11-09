import React from "react";
import "./Auth.css";

const AddressFields = ({ direccion, handleChange }) => (
    <div className="form-group">
        <label>Dirección</label>
        <div className="direccion-grid">
            {/* Fila 1: Calle (4/6), Altura (1/6), Código Postal (1/6) */}
            <input
                type="text"
                name="calle"
                placeholder="Calle"
                value={direccion?.calle}
                onChange={handleChange}
                required
                className="calle"
            />
            <input
                type="number"
                name="altura"
                placeholder="Altura"
                value={direccion?.altura}
                onChange={handleChange}
                required
                className="altura"
            />
            <input
                type="text"
                name="codigoPostal"
                placeholder="Código Postal"
                value={direccion?.codigoPostal}
                onChange={handleChange}
                required
                className="codigoPostal"
            />

            {/* Fila 2: Ciudad, Provincia, País */}
            <input
                type="text"
                name="ciudad"
                placeholder="Ciudad"
                value={direccion?.ubicacion?.ciudad}
                onChange={handleChange}
                required
                className="ciudad"
            />
            <input
                type="text"
                name="provincia"
                placeholder="Provincia"
                value={direccion?.ubicacion?.provincia}
                onChange={handleChange}
                required
                className="provincia"
            />
            <input
                type="text"
                name="pais"
                placeholder="País"
                value={direccion?.ubicacion?.pais}
                onChange={handleChange}
                required
                className="pais"
            />

            {/* Fila 3: Descripción adicional ocupa 2 filas */}
            <textarea
                name="descripcion"
                placeholder="Descripción adicional (ej: tercer piso, al lado del kiosko)"
                value={direccion?.descripcion}
                onChange={handleChange}
                className="descripcion"
            />
        </div>
    </div>
);

export default AddressFields;
