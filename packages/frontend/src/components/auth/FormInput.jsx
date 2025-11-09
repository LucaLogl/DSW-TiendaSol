import React from "react";
import "./Auth.css";


const FormInput = ({ label, name, type, placeholder, value, onChange, Icon, required, iconColor, error}) => (
    <div className="form-group">
        <label htmlFor={name}>{label}</label>
        <div className="input-wrapper">
            <input
                type={type}
                id={name}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className={error ? "input-field-password input-error-password" : "input-field-password"}
            />
            {Icon && <Icon className="input-icon" color={iconColor || "#000"} />}
        </div>
        {error && <p className="error-message-password">{error}</p>}
    </div>
);

export default FormInput;
