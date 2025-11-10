import React from 'react';
import './PersonalInfo.css';

const PersonalInfo = ({ user }) => (
    <div className="info-section">
        <h3 className="section-title">Información Personal</h3>
        <div className="info-grid">
            <div className="info-group">
                <label className="info-label">Nombre Completo</label>
                <input
                    type="text"
                    className="info-input"
                    value={user.nombre}
                    readOnly
                />
            </div>
            <div className="info-group">
                <label className="info-label">Correo Electrónico</label>
                <input
                    type="text"
                    className="info-input"
                    value={user.email}
                    readOnly
                />
            </div>
            <div className="info-group">
                <label className="info-label">Teléfono</label>
                <input
                    type="text"
                    className="info-input"
                    value={user.telefono}
                    readOnly
                />
            </div>
            <div className="info-group">
                <label className="info-label">País</label>
                <input
                    type="text"
                    className="info-input"
                    value={user.direccion?.ubicacion?.pais || 'No registrado'}
                    readOnly
                />
            </div>
        </div>
    </div>
);

export default PersonalInfo;
