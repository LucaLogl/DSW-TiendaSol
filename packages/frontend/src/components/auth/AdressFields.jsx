import React from "react";
import "./Auth.css";

const AddressFields = ({ direccion, handleChange }) => (
    <div className="form-group">
        <label>Dirección</label>
        <div className="direccion-group">
            <input type="text" name="calle" placeholder="Calle" value={direccion?.calle} onChange={handleChange} required />
            <input type="number" name="altura" placeholder="Altura" value={direccion?.altura} onChange={handleChange} required />
            <input type="text" name="codigoPostal" placeholder="Código Postal" value={direccion?.codigoPostal} onChange={handleChange} required />
            <input type="text" name="ciudad" placeholder="Ciudad" value={direccion?.ubicacion?.ciudad} onChange={handleChange} required />
            <input type="text" name="provincia" placeholder="Provincia" value={direccion?.ubicacion?.provincia} onChange={handleChange} required />
            <input type="text" name="pais" placeholder="País" value={direccion?.ubicacion?.pais} onChange={handleChange} required />
        </div>
    </div>
);

export default AddressFields;
