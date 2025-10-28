import React from 'react';
import './StoreInfoSection.css';
import InfoField from "../InfoField/InfoField.jsx";

const StoreInfoSection = ({ user }) => {
    return (
        <div className="store-info-section">
            <h2 className="store-info-title">Información de la Tienda</h2>

            <div className="store-info-grid">
                <InfoField
                    label="Nombre de la Tienda"
                    value={user?.nombre}
                />

                <InfoField
                    label="Categoría Principal"
                    value={user?.categoria}
                />

                <InfoField
                    label="Correo Electrónico"
                    value={user?.email}
                />

                <InfoField
                    label="Teléfono de Contacto"
                    value={user?.telefono}
                />
            </div>

            <div className="store-description-container">
                <label className="store-description-label">
                    Descripción de la Tienda
                </label>
                <div className="store-description-value">
                    {user?.descripcion}
                </div>
            </div>
        </div>
    );
};

export default StoreInfoSection;