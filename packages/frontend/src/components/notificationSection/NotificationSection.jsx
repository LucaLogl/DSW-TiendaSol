import React from 'react';
import {FaClock, FaCheck, FaChevronDown} from 'react-icons/fa';
import NotificationCard from '../notificationCard/NotificationCard.jsx';
import "./NotificationSection.css"

export default function NotificationSection({ title, notifications, state, count, onExtraDetails, isExpanded, onToggle, onMarkAsRead }) {
    return (
        <div className="notification-section">
            <div className="section-header" onClick={onToggle}>
                {state ? (
                    <div className="icon-badge-read">
                        <FaCheck size={14} color="#3b82f6" />
                    </div>
                ) : (
                    <FaClock size={18} color="#f59e0b" />
                )}
                <span className="title-span">{title} ({count})</span>
                <FaChevronDown
                    size={18}
                    className={`chevron ${isExpanded ? 'expanded' : ''}`}
                />
            </div>

            {isExpanded && notifications.map((notif) => (
                <NotificationCard
                    key={notif.id}
                    notification={notif}
                    onExtraDetails={onExtraDetails}
                    onMarkAsRead={onMarkAsRead} // <-- aquí
                />
            ))}
        </div>
    );
}

