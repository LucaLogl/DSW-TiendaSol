import React from 'react';
import NotificationSection from '../notificationSection/NotificationSection.jsx';
import './NotificationPanel.css';

export default function NotificationsPanel({
                                               notificacionesSinLeer,
                                               notificacionesLeidas,
                                               onExtraDetails,
                                               onMarkAsRead,
                                               showAllSinLeer,
                                               showAllLeidas,
                                               onToggleSinLeer,
                                               onToggleLeidas,
                                               totalSinLeer,
                                               totalLeidas,
                                               animatingId
                                           }) {
    return (
        <div className="notifications-container">
            <div className="notifications-wrapper">
                <NotificationSection
                    title="Sin leer"
                    notifications={notificacionesSinLeer}
                    state={false}
                    count={totalSinLeer}
                    onExtraDetails={onExtraDetails}
                    onMarkAsRead={onMarkAsRead}
                    showAll={showAllSinLeer}
                    onToggle={onToggleSinLeer}
                    total={totalSinLeer}
                    animatingId={animatingId}
                />

                <NotificationSection
                    title="Leídas"
                    notifications={notificacionesLeidas}
                    state={true}
                    count={totalLeidas}
                    onExtraDetails={onExtraDetails}
                    onMarkAsRead={onMarkAsRead}
                    showAll={showAllLeidas}
                    onToggle={onToggleLeidas}
                    total={totalLeidas}
                />
            </div>
        </div>
    );
}