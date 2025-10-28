import React, { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";
import NotificationsPanel from '../../components/notificationPanel/NotificationPanel.jsx';
import { getNotificacionesLeidasMock, getNotificacionesSinLeerMock } from '../../services/NotificationsService.js';
import NotificationDetail from "../../components/notificationDetail/NotificationDetail.jsx";
import {FaBell} from "react-icons/fa";
import './Notificaciones.css'

export default function Notificaciones() {
    const { id } = useParams();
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
        <div className="notificaciones-container">
            <div className="notificaciones-header">
                <FaBell className="bell-icon" size={36} />
                <h1>Notificaciones</h1>
            </div>

            <NotificationsPanel
                notificacionesSinLeer={notificacionesSinLeer}
                notificacionesLeidas={notificacionesLeidas}
                onExtraDetails={handleAddAction}
            />

            {selectedNotification && (
                <NotificationDetail
                    notification={selectedNotification}
                    onClose={() => setSelectedNotification(null)}
                    onExtraDetails={handleAddAction}
                />
            )}
        </div>
    );
}
