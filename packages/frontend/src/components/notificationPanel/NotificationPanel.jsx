import React, { useState } from 'react';
import NotificationSection from '../notificationSection/NotificationSection.jsx';
import './NotificationPanel.css';

export default function NotificationsPanel({ notificacionesSinLeer, notificacionesLeidas, onExtraDetails, onMarkAsRead }) {
    const [expandedSinLeer, setExpandedSinLeer] = useState(true);
    const [expandedLeidas, setExpandedLeidas] = useState(true);

    return (
        <div className="notifications-container">
            <div className="notifications-wrapper">
                <NotificationSection
                    title="Sin leer"
                    notifications={notificacionesSinLeer}
                    state={false}
                    count={notificacionesSinLeer.length}
                    onExtraDetails={onExtraDetails}
                    onMarkAsRead={onMarkAsRead} // <-- aquí
                    isExpanded={expandedSinLeer}
                    onToggle={() => setExpandedSinLeer(!expandedSinLeer)}
                />

                <NotificationSection
                    title="Leídas"
                    notifications={notificacionesLeidas}
                    state={true}
                    count={notificacionesLeidas.length}
                    onExtraDetails={onExtraDetails}
                    isExpanded={expandedLeidas}
                    onToggle={() => setExpandedLeidas(!expandedLeidas)}
                />
            </div>
        </div>
    );
}

