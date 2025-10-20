import React, { useState } from "react";
import "./Auth.css";
import { Link, useNavigate } from "react-router-dom";
import logo from '../../assets/logo-color.png';

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login data:", formData);
        navigate("/");
    };

    return (
        <div className="auth-container">
            <div className="auth-wrapper">
                {/* Left Side - Blue Background with Logo */}
                <div className="auth-left">
                    <div className="auth-logo-container">
                        <img src={logo} alt="TiendaSol Logo" className="auth-logo" />
                    </div>
                    <h1 className="auth-brand">TiendaSol</h1>
                    <p className="auth-tagline">Tu tienda online de confianza</p>
                    <p className="auth-tagline">Miles de productos al mejor precio</p>
                </div>

                {/* Right Side - Login Form */}
                <div className="auth-right">
                    <div className="auth-form-container">
                        <h2 className="auth-title">Iniciar Sesión</h2>
                        <p className="auth-subtitle">Ingresa a tu cuenta para continuar</p>

                        <form className="auth-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="email">Correo Electrónico</label>
                                <div className="input-wrapper">
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="ejemplo@correo.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                    <span className="input-icon">📧</span>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Contraseña</label>
                                <div className="input-wrapper">
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                    <span className="input-icon">🔒</span>
                                </div>
                            </div>

                            <button type="submit" className="auth-btn">
                                Iniciar Sesión
                            </button>
                        </form>

                        <div className="auth-divider">
                            <span>o</span>
                        </div>

                        <p className="auth-switch">
                            ¿No tienes una cuenta?{" "}
                            <Link to="/register" className="auth-link">
                                Regístrate aquí
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="auth-footer">
                <p>© 2025 TiendaSol. Todos los derechos reservados.</p>
                <div className="footer-links">
                    <span>Términos y Condiciones</span>
                    <span>Privacidad</span>
                </div>
            </footer>
        </div>
    );
};

export default Login;