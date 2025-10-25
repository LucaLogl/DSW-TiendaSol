import React, { useState } from "react";
import "./Auth.css";
import { Link, useNavigate } from "react-router-dom";
import logo from '../../assets/logo-color.png';
import { mockUsuarios } from "../../mockData/Usuario.js";
import { AiOutlineMail } from "react-icons/ai";
import { AiFillLock } from 'react-icons/ai';
import {useAuth} from "../../contexts/AuthContext.jsx";


const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const navigate = useNavigate();
    const auth = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Buscar el usuario en el mock
        const user = mockUsuarios.find(
            (u) => u.email === formData.email && u.password === formData.password
        );

        if (user) {
            const {password: _pwd, ...userSafe} = user;
            auth.login(userSafe); // actualiza el contexto de autenticación
            navigate("/", {replace: true}); // redirige al home
        } else {
            setError(" Correo o contraseña incorrectos");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-wrapper">
                <div className="auth-left">
                    <div className="auth-logo-container">
                        <img src={logo} alt="TiendaSol Logo" className="auth-logo" />
                    </div>
                    <h1 className="auth-brand">TiendaSol</h1>
                    <p className="auth-tagline">Tu tienda online de confianza</p>
                    <p className="auth-tagline">Miles de productos al mejor precio</p>
                </div>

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
                                    <AiOutlineMail className="input-icon" color={"blue"}
                                    />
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
                                    <AiFillLock className="input-icon" color={"yellow"} />
                                </div>
                            </div>

                            {error && <p className="auth-error">{error}</p>}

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
