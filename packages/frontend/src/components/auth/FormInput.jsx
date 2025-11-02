import React from "react";
import "./Auth.css";


const FormInput = ({ label, name, type, placeholder, value, onChange, Icon, required, iconColor }) => (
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
            />
            {Icon && <Icon className="input-icon" color={iconColor || "#000"} />}
        </div>
    </div>
);

export default FormInput;
