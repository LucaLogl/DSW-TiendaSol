import React from 'react';
import { FaCheck, FaPlus } from "react-icons/fa";
import './NotificationCard.css';

export default function NotificationCard({ notification, onExtraDetails, onMarkAsRead, isAnimating }) {
    return (
        <div
            className={`notification-card ${notification.leida ? 'read' : 'unread'} ${isAnimating ? 'marking-read' : ''}`}
            onClick={() => onExtraDetails(notification)}
        >
            {!notification.leida && (
                <div className="notification-pulse-bar" />
            )}

            <div className="notification-content">
                <div className={`notification-title ${notification.leida ? 'read-title' : ''}`}>
                    {notification.mensaje}
                </div>
                <div className={`notification-date ${notification.leida ? 'read-date' : ''}`}>
                    <span>{notification.fechaAlta}</span>
                    {!notification.leida}
                </div>
            </div>

            <div className="notification-actions" onClick={(e) => e.stopPropagation()}>
                {!notification.leida && (
                    <button
                        className="btn-check"
                        onClick={(e) => {
                            e.stopPropagation();
                            onMarkAsRead(notification);
                        }}
                        title="Marcar como leída"
                    >
                        <FaCheck size={14} />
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
                    <FaPlus size={14} />
                </button>
            </div>
        </div>
    );
}