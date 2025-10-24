import React, { useState, useEffect } from 'react';
import NotificationsPanel from '../../components/notificationPanel/NotificationPanel.jsx';
import { getNotificacionesLeidasMock, getNotificacionesSinLeerMock } from '../../services/NotificationsService.js';
import NotificationDetail from "../../components/notificationDetail/NotificationDetail.jsx";

export default function Notificaciones() {
    const [notificacionesSinLeer, setNotificacionesSinLeer] = useState([]);
    const [notificacionesLeidas, setNotificacionesLeidas] = useState([]);
    const [selectedNotification, setSelectedNotification] = useState(null);


    useEffect(() => {
        getNotificacionesSinLeerMock()
            .then(data => setNotificacionesSinLeer(data))
            .then(() => getNotificacionesLeidasMock()
                .then(data => setNotificacionesLeidas(data))
            )
            .catch(err => console.log(err));
    }, []);

    const handleAddAction = (notif) => {
        setSelectedNotification(notif);
    };

    return (
        <>
        <NotificationsPanel
            notificacionesSinLeer={notificacionesSinLeer}
            notificacionesLeidas={notificacionesLeidas}
            onExtraDetails={handleAddAction}
        />

        {selectedNotification && (
            <NotificationDetail
                notification={selectedNotification}
                onClose={() => setSelectedNotification(null)}
                onExtraDetails={handleAddAction }

            />
        )}
        </>
    );
}
