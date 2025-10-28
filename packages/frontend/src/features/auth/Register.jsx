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

                {/* Right Side - Register Form */}
                <div className="auth-right">
                    <div className="auth-form-container">
                        <h2 className="auth-title">Crear Cuenta</h2>
                        <p className="auth-subtitle">Completa tus datos para registrarte</p>

                        <form className="auth-form" onSubmit={handleSubmit}>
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
                                    />
                                    <FaUser className={"input-icon"} color={"#000"}/>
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
                                    />
                                    <FaEnvelope className={"input-icon"} color={"#000"}/>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="rol">Rol</label>
                                <div className="role-selector">
                                    <button
                                        type="button"
                                        className={`role-btn ${formData.rol === "comprador" ? "active" : ""}`}
                                        onClick={() => setFormData({ ...formData, rol: "comprador" })}
                                    >
                                        Comprador
                                    </button>
                                    <button
                                        type="button"
                                        className={`role-btn ${formData.rol === "vendedor" ? "active" : ""}`}
                                        onClick={() => setFormData({ ...formData, rol: "vendedor" })}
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
                                    />
                                    <FaPhoneAlt className="input-icon" color={"#000"}/>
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
                                    />
                                    <FaMapPin className="input-icon" color={"#F00"}/>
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
                                    <FaLock className="input-icon" color={"#FA0"}/>
                                </div>
                            </div>

                            <button type="submit" className="auth-btn">
                                Crear Cuenta
                            </button>
                        </form>

                        <div className="auth-divider">
                            <span>o</span>
                        </div>

                        <p className="auth-switch">
                            ¿Ya tienes una cuenta?{" "}
                            <Link to="/login" className="auth-link">
                                Inicia sesión aquí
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

export default Register;