import React, { useEffect } from 'react';
import './ErrorAlert.css';

const ErrorAlert = ({ message, onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className="alert-overlay">
            <div className="alert-container error">
                <div className="alert-icon">✕</div>
                <div className="alert-message">{message}</div>
            </div>
        </div>
    );
};

export default ErrorAlert;