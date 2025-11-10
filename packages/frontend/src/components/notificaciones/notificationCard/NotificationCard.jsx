import React from 'react'
import { FaCheck, FaPlus } from "react-icons/fa"
import './NotificationCard.css';

export default function NotificationCard({ notification, onExtraDetails, onMarkAsRead }) {
    return (
        <div className={`notification-card ${notification.esLeida ? 'read' : 'unread'}`}>
            <div className="notification-content">
                <div className={`notification-title ${notification.esLeida ? 'read-title' : ''}`}>
                    {notification.mensaje}
                </div>
                <div className={`notification-date ${notification.esLeida ? 'read-date' : ''}`}>
                    {notification.fechaAlta}
                </div>
            </div>

            <div className="notification-actions">
                {!notification.esLeida && (
                    <button
                        className="btn-check"
                        onClick={(e) => {
                            e.stopPropagation();
                            onMarkAsRead(notification); // <-- aquí
                        }}
                        title="Marcar como leída"
                    >
                        <FaCheck size={16} />
                    </button>
                )}
                <button
                    className="btn-plus"
                    onClick={(e) => {
                        e.stopPropagation();
                        onExtraDetails(notification);
                    }}
                    title="Ver detalles"
                >
                    <FaPlus size={16} />
                </button>
            </div>
        </div>
    );
}
