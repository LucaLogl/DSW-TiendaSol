import React, { useEffect } from 'react';
import './SuccessAlert.css';
import {FaCheck} from "react-icons/fa";

const SuccessAlert = ({ message, onClose, duration = 3000 }) => {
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
                    <FaCheck size={24} color="#ffffff" />
                </div>
                <div className="alert-message">{message}</div>
            </div>
        </div>
    );
};

export default SuccessAlert;