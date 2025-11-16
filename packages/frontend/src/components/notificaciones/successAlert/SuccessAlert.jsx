import React, { useEffect } from 'react';
import './SuccessAlert.css';
import { FaCheck, FaTimes } from "react-icons/fa";

const SuccessAlert = ({ message, onClose, duration = 3000, children }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className="alert-overlay">
            <div className="alert-container success">
                <div className="alert-icon">
                    <FaCheck size={14} color="#ffffff" />
                </div>
                <div className="alert-message">{message}</div>
                {children && <div className="alert-body">{children}</div>}
                <button
                    className="alert-close-btn"
                    onClick={onClose}
                    aria-label="Cerrar"
                >
                    <FaTimes size={12} color="#ffffff" />
                </button>
            </div>
        </div>
    );
};

export default SuccessAlert;