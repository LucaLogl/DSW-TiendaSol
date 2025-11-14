import React from 'react';
import NotificationCard from '../notificationCard/NotificationCard.jsx';
import { FaChevronUp, FaChevronDown } from 'react-icons/fa';
import './NotificationSection.css';

export default function NotificationSection({
                                                title,
                                                notifications,
                                                state,
                                                count,
                                                onExtraDetails,
                                                onMarkAsRead,
                                                showAll,
                                                onToggle,
                                                total
                                            }) {
    return (
        <div className="notification-section">
            <div className="section-header">
                <div className="header-left">
                    <h2>{title}</h2>
                    <span className="notification-count">({count})</span>
                </div>

                {total > 3 && (
                    <button
                        className="collapse-btn"
                        onClick={onToggle}
                    >
                        {showAll ? (
                            <>
                                <FaChevronUp size={16} />
                                Mostrar menos
                            </>
                        ) : (
                            <>
                                <FaChevronDown size={16} />
                                Ver más ({total - 3} más)
                            </>
                        )}
                    </button>
                )}
            </div>

            <div className="notifications-list">
                {notifications && notifications.length > 0 ? (
                    notifications.map((notif) => (
                        <NotificationCard
                            key={notif.id}
                            notification={notif}
                            onExtraDetails={onExtraDetails}
                            onMarkAsRead={onMarkAsRead}
                        />
                    ))
                ) : (
                    <p className="no-notifications">No hay notificaciones</p>
                )}
            </div>
        </div>
    );
}
