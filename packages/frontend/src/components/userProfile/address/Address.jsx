import React from 'react';
import './Address.css';
import {FaLocationPin} from "react-icons/fa6";

const Address = ({ direccion }) => (
    <div className="address-section">
        <div className="address-content">
            <div className="map-placeholder">
                <div className="map-grid"></div>
                <FaLocationPin size={32} className="map-pin" />
            </div>
            <div className="address-details">
                <h3>Dirección de Envío</h3>
                <div className="address-line">
                    <FaLocationPin size={16} className="address-icon" />
                    <span>{direccion?.calle + ' ' + direccion?.altura + ', ' + direccion?.ubicacion?.ciudad}</span>
                </div>

            </div>
        </div>
    </div>
);

export default Address;