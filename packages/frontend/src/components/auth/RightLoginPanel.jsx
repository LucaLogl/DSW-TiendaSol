import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineMail, AiFillLock } from "react-icons/ai";
import FormInput from "./FormInput";
import { getUsuarioPorDimensiones } from "../../services/CredentialsService.js";
import { getUser } from "../../services/UsersService.js";
import "./Auth.css";
import { motion } from "framer-motion";

const RightLoginPanel = ({ formData, setFormData, error, setError, navigate, auth }) => {
    const [loading, setLoading] = useState(false);
    const [inputError, setInputError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setInputError(""); // limpia el error al escribir
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setInputError("");

        // Validación básica antes del request
        if (!formData.email || !formData.password) {
            setInputError("Por favor completá todos los campos.");
            setLoading(false);
            return;
        }

        getUsuarioPorDimensiones(formData.email, formData.password)
            .then((userID) => {
                const id = userID?.usuario;
                if (!id) throw new Error("Usuario no encontrado");
                return getUser(id);
            })
            .then((user) => {
                const userCompleto = { ...user, email: formData.email };
                auth.login(userCompleto);
                navigate("/", { replace: true });
            })
            .catch(() => {
                setInputError("Correo o contraseña incorrectos");
                setLoading(false);
            });
    };

    return (
        <div className="auth-right">
            <div className="auth-form-container">
                <h2 className="auth-title">Iniciar Sesión</h2>
                <p className="auth-subtitle">Ingresa a tu cuenta para continuar</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <FormInput
                        label="Correo Electrónico"
                        name="email"
                        type="email"
                        placeholder="ejemplo@correo.com"
                        value={formData.email}
                        onChange={handleChange}
                        Icon={AiOutlineMail}
                        required
                        iconColor="#6AF"
                    />

                    <FormInput
                        label="Contraseña"
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                        Icon={AiFillLock}
                        required
                        iconColor="orange"
                    />

                    {/* ✅ Error único debajo del campo de contraseña */}
                    {inputError && (
                        <motion.p
                            className="input-error"
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {inputError}
                        </motion.p>
                    )}

                    <button
                        type="submit"
                        className="auth-btn"
                        disabled={loading}
                        style={{
                            backgroundColor: loading ? "#cbd5e1" : "var(--primary-blue)",
                            cursor: loading ? "not-allowed" : "pointer",
                        }}
                    >
                        {loading ? "Cargando..." : "Iniciar Sesión"}
                    </button>
                </form>

                <div className="auth-divider"><span>o</span></div>

                <p className="auth-switch">
                    ¿No tienes una cuenta?{" "}
                    <Link to="/register" className="auth-link">
                        Regístrate aquí
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default RightLoginPanel;
