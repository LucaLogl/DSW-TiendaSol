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
                                                total,
                                                animatingId
                                            }) {
    return (
        <div className="notification-section">
            <div className="section-header">
                <div className="header-left">
                    <h2>{title}</h2>
                    <span className={`notification-count ${state ? 'read-count' : 'unread-count'}`}>
                        {count}
                    </span>
                </div>

                {total > 3 && (
                    <button
                        className={`collapse-btn ${showAll ? 'active' : ''}`}
                        onClick={onToggle}
                    >
                        {showAll ? (
                            <>
                                <FaChevronUp size={14} />
                                Mostrar menos
                            </>
                        ) : (
                            <>
                                <FaChevronDown size={14} />
                                Ver más ({total - 3})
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
                            isAnimating={animatingId === notif.id}
                        />
                    ))
                ) : (
                    <p className="no-notifications">
                        {state ? 'No hay notificaciones leídas' : 'No tienes notificaciones sin leer'}
                    </p>
                )}
            </div>
        </div>
    );
}