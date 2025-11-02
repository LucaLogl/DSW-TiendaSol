import React from "react";
import "./Auth.css";

const LeftPanel = ({ logo }) => (
    <div className="auth-left" role="complementary" aria-label="Información sobre TiendaSol">
        <div className="auth-logo-container">
            <img src={logo} alt="Logo de TiendaSol" className="auth-logo" />
        </div>
        <h1 className="auth-brand">TiendaSol</h1>
        <p className="auth-tagline">Tu tienda online de confianza</p>
        <p className="auth-tagline">Miles de productos al mejor precio</p>
    </div>
);

export default LeftPanel;
