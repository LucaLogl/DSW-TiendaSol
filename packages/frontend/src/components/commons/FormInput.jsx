import React from "react";
import "../auth/Auth.css";

const FormInput = ({
                       label,
                       name,
                       type,
                       placeholder,
                       value,
                       onChange,
                       Icon,
                       required,
                       iconColor,
                       error,
                       className = ""
                   }) => (
    <div className={`form-group ${className}`}> {/* 👈 aplica la clase extra */}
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
                aria-invalid={!!error}
                aria-describedby={error ? `${name}-error` : undefined}
                className={error ? "input-field-password input-error-password" : "input-field-password"}
            />
            {Icon && <Icon className="input-icon-login" color={iconColor || "#000"} />}
        </div>
        {error && (
            <p id={`${name}-error`} className="error-message-password">
                {error}
            </p>
        )}
    </div>
);

export default FormInput;
