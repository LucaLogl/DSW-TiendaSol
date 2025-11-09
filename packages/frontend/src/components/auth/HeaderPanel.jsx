import React from "react";
import "./Auth.css";

const HeaderPanel = ({ logo }) => (
    <header className="auth-header" role="banner" aria-label="Encabezado TiendaSol">
        <div className="auth-header-content">
            <div className="auth-header-left">
                <div className="auth-logo-container">
                    <img src={logo} alt="Logo de TiendaSol" className="auth-logo" />
                </div>
            </div>
            <div className="auth-header-right">
                <h1 className="auth-brand">TiendaSol</h1>
                <p className="auth-tagline">Tu tienda online de confianza</p>
                <p className="auth-tagline">Miles de productos al mejor precio</p>
            </div>
        </div>
    </header>
);

export default HeaderPanel;
