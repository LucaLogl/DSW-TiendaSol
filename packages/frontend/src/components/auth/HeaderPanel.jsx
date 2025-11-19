import React from "react";

const HeaderPanel = ({ logo }) => (
    <header className="auth-header" role="banner" aria-label="Encabezado TiendaSol">
        {/* Elementos decorativos de fondo */}
        <div className="auth-header-bg-circle auth-header-bg-circle-1"></div>
        <div className="auth-header-bg-circle auth-header-bg-circle-2"></div>
        <div className="auth-header-bg-circle auth-header-bg-circle-3"></div>

        <div className="auth-header-content">
            <div className="auth-header-left">
                <div className="auth-logo-container">
                    <img src={logo || "https://via.placeholder.com/70"} alt="Logo de TiendaSol" className="auth-logo" />
                </div>
            </div>
            <div className="auth-header-right">
                <h1 className="auth-brand">TiendaSol</h1>
                <div className="auth-header-taglines">
                    <p className="auth-tagline auth-tagline-primary">Tu tienda online de confianza</p>
                    <p className="auth-tagline auth-tagline-secondary">Miles de productos al mejor precio</p>
                </div>
            </div>
        </div>
    </header>
);

export default HeaderPanel;