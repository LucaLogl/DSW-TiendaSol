import React from 'react';
import './StoreProfileCard.css';
import StoreInfo from './StoreInfo';
import StoreStats from './StoreStats';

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
                        initials={user?.initials}
                        email={user?.email}
                        //location={user?.direccion.calle + ', ' + user?.direccion.ciudad}
                    />
                    <StoreStats stats={stats} />
                </div>
            </div>
        </div>
    );
}
