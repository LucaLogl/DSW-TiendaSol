import React, { useState } from "react";
import "./Auth.css";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhoneAlt, FaMapPin, FaLock } from 'react-icons/fa';
import logo from '../../assets/logo-color.png';

const Register = () => {
    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        rol: "comprador",
        telefono: "",
        direccion: "",
        password: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Datos de registro:", formData);
        navigate("/login");
    };

    return (
        <div
            className="auth-container"
            role="main"
            aria-label="Página de registro de usuario en TiendaSol"
        >
            <div className="auth-wrapper">

                {/* Left Side */}
                <div
                    className="auth-left"
                    role="complementary"
                    aria-label="Información sobre TiendaSol"
                >
                    <div className="auth-logo-container">
                        <img
                            src={logo}
                            alt="Logo de TiendaSol"
                            className="auth-logo"
                            aria-hidden="false"
                        />
                    </div>
                    <h1 className="auth-brand">TiendaSol</h1>
                    <p className="auth-tagline">Tu tienda online de confianza</p>
                    <p className="auth-tagline">Miles de productos al mejor precio</p>
                </div>

                {/* Right Side */}
                <div className="auth-right" role="form" aria-label="Formulario de creación de cuenta">
                    <div className="auth-form-container">
                        <h2 className="auth-title">Crear Cuenta</h2>
                        <p className="auth-subtitle">
                            Completa tus datos para registrarte
                        </p>

                        <form
                            className="auth-form"
                            onSubmit={handleSubmit}
                            aria-labelledby="register-title"
                        >
                            <div className="form-group">
                                <label htmlFor="nombre">Nombre Completo</label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        id="nombre"
                                        name="nombre"
                                        placeholder="Juan Pérez"
                                        value={formData.nombre}
                                        onChange={handleChange}
                                        required
                                        aria-required="true"
                                        aria-label="Nombre completo del usuario"
                                    />
                                    <FaUser className="input-icon" color="#000" aria-hidden="true" />
                                </div>
                            </div>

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
                                        aria-required="true"
                                        aria-label="Correo electrónico del usuario"
                                    />
                                    <FaEnvelope className="input-icon" color="#000" aria-hidden="true" />
                                </div>
                            </div>

                            <div
                                className="form-group"
                                role="radiogroup"
                                aria-label="Seleccionar rol del usuario"
                            >
                                <label htmlFor="rol">Rol</label>
                                <div className="role-selector">
                                    <button
                                        type="button"
                                        className={`role-btn ${formData.rol === "comprador" ? "active" : ""}`}
                                        onClick={() => setFormData({ ...formData, rol: "comprador" })}
                                        aria-pressed={formData.rol === "comprador"}
                                        aria-label="Seleccionar rol comprador"
                                    >
                                        Comprador
                                    </button>
                                    <button
                                        type="button"
                                        className={`role-btn ${formData.rol === "vendedor" ? "active" : ""}`}
                                        onClick={() => setFormData({ ...formData, rol: "vendedor" })}
                                        aria-pressed={formData.rol === "vendedor"}
                                        aria-label="Seleccionar rol vendedor"
                                    >
                                        Vendedor
                                    </button>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="telefono">Teléfono</label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        id="telefono"
                                        name="telefono"
                                        placeholder="+54 9 11 1234-5678"
                                        value={formData.telefono}
                                        onChange={handleChange}
                                        required
                                        aria-required="true"
                                        aria-label="Número de teléfono del usuario"
                                    />
                                    <FaPhoneAlt className="input-icon" color="#000" aria-hidden="true" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="direccion">Dirección</label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        id="direccion"
                                        name="direccion"
                                        placeholder="Av. Corrientes 1234, Buenos Aires"
                                        value={formData.direccion}
                                        onChange={handleChange}
                                        required
                                        aria-required="true"
                                        aria-label="Dirección del usuario"
                                    />
                                    <FaMapPin className="input-icon" color="#000" aria-hidden="true" />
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
                                        aria-required="true"
                                        aria-label="Contraseña para iniciar sesión"
                                    />
                                    <FaLock className="input-icon" color="#000" aria-hidden="true" />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="auth-btn"
                                aria-label="Crear cuenta nueva"
                            >
                                Crear Cuenta
                            </button>
                        </form>

                        <div
                            className="auth-divider"
                            role="separator"
                            aria-hidden="true"
                        >
                            <span>o</span>
                        </div>

                        <p className="auth-switch">
                            ¿Ya tienes una cuenta?{" "}
                            <Link
                                to="/login"
                                className="auth-link"
                                aria-label="Ir a la página de inicio de sesión"
                            >
                                Inicia sesión aquí
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer
                className="auth-footer"
                role="contentinfo"
                aria-label="Información legal y de derechos de TiendaSol"
            >
                <p>© 2025 TiendaSol. Todos los derechos reservados.</p>
                <div className="footer-links">
                    <span role="link" tabIndex="0">Términos y Condiciones</span>
                    <span role="link" tabIndex="0">Privacidad</span>
                </div>
            </footer>
        </div>
    );
};

export default Register;
