import React from 'react';
import './StoreProfile.css';
import StoreInfo from './StoreInfo';
import StoreStats from './StoreStats';

export default function StoreProfile({ store }) {
    return (
        <div className="store-profile-container">
            <div className="store-profile-card">
                <div className="store-profile-content">
                    <StoreInfo
                        nombre={store.nombre}
                        initials={store.initials}
                        email={store.email}
                        location={store.location}
                    />
                    <StoreStats stats={store.stats} />
                </div>
            </div>
        </div>
    );
}
