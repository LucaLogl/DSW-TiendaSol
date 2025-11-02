import React from "react";
import "./Auth.css";

const RoleSelector = ({ formData, setFormData }) => (
    <div className="form-group" role="radiogroup" aria-label="Seleccionar rol del usuario">
        <label htmlFor="rol">Rol</label>
        <div className="role-selector">
            <button
                type="button"
                className={`role-btn ${formData.tipo === "comprador" ? "active" : ""}`}
                onClick={() => setFormData({ ...formData, tipo: "comprador" })}
            >
                Comprador
            </button>
            <button
                type="button"
                className={`role-btn ${formData.tipo === "vendedor" ? "active" : ""}`}
                onClick={() => setFormData({ ...formData, tipo: "vendedor" })}
            >
                Vendedor
            </button>
        </div>
    </div>
);

export default RoleSelector;
