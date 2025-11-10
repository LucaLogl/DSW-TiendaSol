import React from 'react';
import './StoreProfileCard.css';
import StoreInfo from './StoreInfo.jsx';
import StoreStats from './StoreStats.jsx';

export default function StoreProfileCard({ user }) {
    const stats = {
        productosVendidos: user.productosVendidos,
        productosActivos: user.productosActivos
    };
    return (
        <div className="store-profile-container">
            <div className="store-profile-card">
                <div className="store-profile-content">
                    <StoreInfo
                        nombre={user?.nombre}
                        image={user?.imagenPerfil}
                        email={user?.email}
                        location={user?.direccion.calle + ', ' + user?.direccion.ubicacion.ciudad}
                    />
                    <StoreStats stats={stats} />
                </div>
            </div>
        </div>
    );
}
