import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaBell } from "react-icons/fa";
import { fetchRead, fetchUnread, markAsRead } from "../../services/NotificationsService.js";
import NotificationsPanel from "../../components/notificaciones/notificationPanel/NotificationPanel.jsx";
import NotificationDetail from "../../components/notificaciones/notificationDetail/NotificationDetail.jsx";
import SuccessAlert from "../../components/notificaciones/successAlert/SuccessAlert.jsx";
import { useOutletContext } from "react-router-dom";
import "./Notificaciones.css";

export default function Notificaciones() {
    const { id } = useParams();
    const [notificacionesSinLeer, setNotificacionesSinLeer] = useState([]);
    const [notificacionesLeidas, setNotificacionesLeidas] = useState([]);
    const [selectedNotification, setSelectedNotification] = useState(null);
    const [showAlert, setShowAlert] = useState(false);
    const [showAllSinLeer, setShowAllSinLeer] = useState(false);
    const [showAllLeidas, setShowAllLeidas] = useState(false);
    const [animatingId, setAnimatingId] = useState(null);

    const { unreadCount, setUnreadCount } = useOutletContext();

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
    }, [id, setUnreadCount]);

    const handleAddAction = (notif) => {
        setSelectedNotification(notif);
    };

    const handleMarkAsRead = (notif) => {
        if (!notif.leida) {
            setAnimatingId(notif.id);

            setTimeout(() => {
                markAsRead(notif.id)
                    .then(() => {
                        setShowAlert(true);
                        Promise.all([
                            fetchUnread(id),
                            fetchRead(id)
                        ])
                            .then(([sinLeer, leidas]) => {
                                setNotificacionesSinLeer(sinLeer);
                                setNotificacionesLeidas(leidas);
                                setUnreadCount(sinLeer.length);
                                setAnimatingId(null);
                            })
                            .catch(err => console.error("Error al refrescar notificaciones:", err));
                    })
                    .catch(err => {
                        console.error("Error al marcar notificación como leída:", err);
                        setAnimatingId(null);
                    });
            }, 500);
        }
    };

    const sortedSinLeer = [...notificacionesSinLeer].sort(
        (a, b) => new Date(b.fechaAlta) - new Date(a.fechaAlta)
    );
    const sortedLeidas = [...notificacionesLeidas].sort(
        (a, b) => new Date(b.fechaAlta) - new Date(a.fechaAlta)
    );

    const displayedSinLeer = showAllSinLeer ? sortedSinLeer : sortedSinLeer.slice(0, 3);
    const displayedLeidas = showAllLeidas ? sortedLeidas : sortedLeidas.slice(0, 3);

    return (
        <div className="notificaciones-page">
            {showAlert && (
                <SuccessAlert
                    message="Notificación marcada como leída correctamente"
                    onClose={() => setShowAlert(false)}
                    duration={3000}
                />
            )}

            <div className="notificaciones-header">
                <div className="header-icon-wrapper">
                    <FaBell className="bell-icon" size={28} />
                </div>
                <div className="header-content">
                    <h1>Notificaciones</h1>
                    <p className="header-subtitle">
                        Tienes {notificacionesSinLeer.length} notificaciones sin leer
                    </p>
                </div>
            </div>

            <NotificationsPanel
                notificacionesSinLeer={displayedSinLeer}
                notificacionesLeidas={displayedLeidas}
                onExtraDetails={handleAddAction}
                onMarkAsRead={handleMarkAsRead}
                showAllSinLeer={showAllSinLeer}
                showAllLeidas={showAllLeidas}
                onToggleSinLeer={() => setShowAllSinLeer(!showAllSinLeer)}
                onToggleLeidas={() => setShowAllLeidas(!showAllLeidas)}
                totalSinLeer={notificacionesSinLeer.length}
                totalLeidas={notificacionesLeidas.length}
                animatingId={animatingId}
            />

            {selectedNotification && (
                <NotificationDetail
                    notification={selectedNotification}
                    onClose={() => setSelectedNotification(null)}
                />
            )}
        </div>
    );
}