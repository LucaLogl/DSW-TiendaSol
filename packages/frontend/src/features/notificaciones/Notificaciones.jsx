import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaBell } from "react-icons/fa";
import { getNotificacionesSinLeerMock, getNotificacionesLeidasMock } from "../mockData/NotificacionesMocks.js"; // ajustá la ruta
import NotificationsPanel from "../components/NotificationsPanel";
import NotificationDetail from "../components/NotificationDetail";

export default function Notificaciones() {
    const { id } = useParams();
    const [notificacionesSinLeer, setNotificacionesSinLeer] = useState([]);
    const [notificacionesLeidas, setNotificacionesLeidas] = useState([]);
    const [selectedNotification, setSelectedNotification] = useState(null);

    useEffect(() => {
        if (!id) return;

        Promise.all([
            getNotificacionesSinLeerMock(id.toLowerCase()),
            getNotificacionesLeidasMock(id.toLowerCase())
        ])
            .then(([sinLeer, leidas]) => {
                setNotificacionesSinLeer(sinLeer);
                setNotificacionesLeidas(leidas);
            })
            .catch(err => console.error("Error al cargar notificaciones:", err));
    }, [id]);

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
