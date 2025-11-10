import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaBell } from "react-icons/fa";
import { getNotificacionesSinLeerMock, getNotificacionesLeidasMock } from "../../services/NotificationsService.js";
import NotificationsPanel from "../../components/notificaciones/notificationPanel/NotificationPanel.jsx";
import NotificationDetail from "../../components/notificaciones/notificationDetail/NotificationDetail.jsx";
import {useOutletContext} from "react-router-dom";
import "./Notificaciones.css";

export default function Notificaciones() {
    const { id } = useParams();
    const [notificacionesSinLeer, setNotificacionesSinLeer] = useState([]);
    const [notificacionesLeidas, setNotificacionesLeidas] = useState([]);
    const [selectedNotification, setSelectedNotification] = useState(null);

    const {unreadCount, setUnreadCount} = useOutletContext();

    useEffect(() => {
        if (!id) return;

        Promise.all([
            getNotificacionesSinLeerMock("1"),
            getNotificacionesLeidasMock("1")
        ])
            .then(([sinLeer, leidas]) => {
                setNotificacionesSinLeer(sinLeer);
                setNotificacionesLeidas(leidas);
                    setUnreadCount(sinLeer.length);
            })
            .catch(err => console.error("Error al cargar notificaciones:", err));
    }, [id]);

    const handleAddAction = (notif) => {
        setSelectedNotification(notif);
    };

    const handleMarkAsRead = (notif) => {
        if (!notif.esLeida) {
            const updatedNotif = { ...notif, esLeida: true };
            setNotificacionesSinLeer(prev => prev.filter(n => n.id !== notif.id));
            setNotificacionesLeidas(prev => [updatedNotif, ...prev]);

            setUnreadCount(unreadCount - 1);
        }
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
                onMarkAsRead={handleMarkAsRead}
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
