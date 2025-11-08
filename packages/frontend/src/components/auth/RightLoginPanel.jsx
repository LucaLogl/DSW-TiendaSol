import React from "react";
import { Link } from "react-router-dom";
import { AiOutlineMail, AiFillLock } from 'react-icons/ai';
import FormInput from "./FormInput";
import { getUsuarioPorDimensiones } from "../../services/CredentialsService.js";
import { getUser } from "../../services/UsersService.js";
import "./Auth.css";
import { motion } from "framer-motion";
import { useState } from "react";
import Modal from "../commons/Modal.jsx";

const RightLoginPanel = ({ formData, setFormData, error, setError, navigate, auth }) => {

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [modalMessage, setModalMessage] = useState("");

    const handleLoginError = (msg) => {
        setModalMessage(msg);
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        getUsuarioPorDimensiones(formData.email, formData.password)
            .then(userID => {
                console.log("Respuesta completa de getUsuarioPorDimensiones:", userID);
                const id = userID.usuario; // <-- verificá si realmente existe esta propiedad
                console.log("ID extraído:", id);
                return getUser(id);
            })
                    .then(user => {
                        const userCompleto = { ...user, email: formData.email };
                        auth.login(userCompleto);
                        navigate("/", { replace: true });
                    })
                    .catch(err => {
                        handleLoginError("Correo o contraseña incorrectos");
                        setLoading(false);
                    })

            .catch(err => {
                handleLoginError("Correo o contraseña incorrectos");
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

                    {error && (
                        <motion.p
                            className="auth-error"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            {error}
                        </motion.p>
                    )}

                    <button
                        type="submit"
                        className="auth-btn"
                        disabled={loading}
                        style={{
                            backgroundColor: loading ? "#cbd5e1" : "var(--primary-blue)",
                            cursor: loading ? "not-allowed" : "pointer"
                        }}
                    >
                        {loading ? "Cargando..." : "Iniciar Sesión"}
                    </button>

                </form>

                <div className="auth-divider"><span>o</span></div>

                <p className="auth-switch">
                    ¿No tienes una cuenta? <Link to="/register" className="auth-link">Regístrate aquí</Link>
                </p>
            </div>
            <Modal
                show={showModal}
                onClose={() => setShowModal(false)}
                title="Error"
            >
                <p>{modalMessage}</p>
            </Modal>
        </div>
    );
};

export default RightLoginPanel;
