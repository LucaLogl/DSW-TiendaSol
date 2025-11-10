import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import "./StoreProfileCard.css";
import defaultTienda from '../../../assets/tienda-default.png';

export default function StoreInfo({ nombre, image, email, location, manager }) {

    return (
        <div className="store-info">
            <div className="store-avatar" aria-label={`Avatar de ${nombre}`}>
                <img src={image || defaultTienda} alt={nombre} />
            </div>
            <div>
                <h2 className="store-name">{nombre}</h2>
                <div className="store-details">
                    <div className="store-detail">
                        <Mail className="icon" />
                        <span>{email}</span>
                    </div>
                    <div className="store-detail">
                        <MapPin className="icon" />
                        <span>{location}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
