import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaBell } from "react-icons/fa";
import { fetchRead, fetchUnread, markAsRead } from "../../services/NotificationsService.js";
import NotificationsPanel from "../../components/notificaciones/notificationPanel/NotificationPanel.jsx";
import NotificationDetail from "../../components/notificaciones/notificationDetail/NotificationDetail.jsx";
import SuccessAlert from "../../components/notificaciones/successAlert/SuccessAlert.jsx";
import {useOutletContext} from "react-router-dom";
import "./Notificaciones.css";

export default function Notificaciones() {
    const { id } = useParams();
    const [notificacionesSinLeer, setNotificacionesSinLeer] = useState([]);
    const [notificacionesLeidas, setNotificacionesLeidas] = useState([]);
    const [selectedNotification, setSelectedNotification] = useState(null);
    const [showAlert, setShowAlert] = useState(false); // ← Estado para mostrar la alerta

    const {unreadCount, setUnreadCount} = useOutletContext();

    useEffect(() => {
        if (!id) return;

        Promise.all([
            fetchUnread(id),
            fetchRead(id)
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
            markAsRead(notif.id)
                .then(() => {
                    // Mostrar la alerta de éxito
                    setShowAlert(true);

                    Promise.all([
                        fetchUnread(id),
                        fetchRead(id)
                    ])
                        .then(([sinLeer, leidas]) => {
                            setNotificacionesSinLeer(sinLeer);
                            setNotificacionesLeidas(leidas);
                            setUnreadCount(sinLeer.length);
                        })
                        .catch(err => console.error("Error al refrescar notificaciones:", err));
                })
                .catch(err => {
                    console.error("Error al marcar notificación como leída:", err);
                    // Opcionalmente mostrar alerta de error
                });
        }
    };

    return (
        <div className="notificaciones-container">
            {/* Alerta de éxito */}
            {showAlert && (
                <SuccessAlert
                    message="Notificación marcada como leída correctamente"
                    onClose={() => setShowAlert(false)}
                    duration={3000}
                />
            )}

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