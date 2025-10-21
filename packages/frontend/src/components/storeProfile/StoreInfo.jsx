import React from 'react';
import { Mail, MapPin } from 'lucide-react';

export default function StoreInfo({ name, initials, email, location, manager }) {
    return (
        <div className="store-info">
            <div className="store-avatar" aria-label={`Avatar de ${name}`}>
                <span>{initials}</span>
            </div>
            <div>
                <h2 className="store-name">{name}</h2>
                <div className="store-details">
                    <div className="store-detail">
                        <span className="detail-label">👤</span>
                        <span>Gerente: {manager}</span>
                    </div>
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
