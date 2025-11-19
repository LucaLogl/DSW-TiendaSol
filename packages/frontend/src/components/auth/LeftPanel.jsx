import React from "react";

const LeftPanel = ({ logo }) => (
    <div className="auth-left" role="complementary" aria-label="Información sobre TiendaSol">
        {/* Elementos decorativos de fondo */}
        <div className="auth-left-bg-circle auth-left-bg-circle-1"></div>
        <div className="auth-left-bg-circle auth-left-bg-circle-2"></div>
        <div className="auth-left-bg-circle auth-left-bg-circle-3"></div>

        {/* Contenido principal */}
        <div className="auth-left-content">
            <div className="auth-logo-container">
                <img src={logo || "https://via.placeholder.com/70"} alt="Logo de TiendaSol" className="auth-logo" />
            </div>

            <h1 className="auth-brand">TiendaSol</h1>

            <div className="auth-taglines">
                <p className="auth-tagline-main">Tu tienda online de confianza</p>
                <p className="auth-tagline-sub">Miles de productos al mejor precio</p>
            </div>
        </div>
    </div>
);

export default LeftPanel;