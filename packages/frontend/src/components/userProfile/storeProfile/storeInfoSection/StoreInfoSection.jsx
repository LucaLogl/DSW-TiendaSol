import React from 'react';
import './StoreInfoSection.css';
import InfoField from "../infoField/InfoField.jsx";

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
                    label="Correo Electrónico"
                    value={user?.email}
                />

                <InfoField
                    label="Teléfono de Contacto"
                    value={user?.telefono}
                />

                <InfoField
                    label="Descripción de la tienda"
                    value={user?.descripcion}
                />
            </div>

        </div>
    );
};

export default StoreInfoSection;