import React from 'react';
import './InfoField.css';

const InfoField = ({ label, value }) => {
    return (
        <div className="info-field">
            <label className="info-field-label">
                {label}
            </label>
            <div className="info-field-value">
                {value}
            </div>
        </div>
    );
};

export default InfoField;