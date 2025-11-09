import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhoneAlt, FaLock } from 'react-icons/fa';
import FormInput from "./FormInput";
import RoleSelector from "./RoleSelector";
import InteractiveMap from "./mapaInteractivo/MapaInteractivo.jsx";
import "./Auth.css";
import ProfileUpload from './profileUpload/ProfileUpload.jsx';
import { createUser } from "../../services/UsersService.js";
import Modal from "../commons/Modal.jsx";

const RightPanel = ({ formData, credentials, handleChange, handleCredentialsChange, setFormData, passwordError,
                        setPasswordError }) => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);


    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const usuario = {
            nombre: formData.nombre,
            telefono:  Number(formData.telefono),
            tipo: formData.tipo.toUpperCase(),
            direccion: {
                calle: formData?.direccion?.calle,
                altura: Number(formData?.direccion?.altura),
                codigoPostal: formData?.direccion?.codigoPostal,
                ubicacion: {
                    ciudad: formData.direccion?.ubicacion?.ciudad,
                    provincia: formData.direccion?.ubicacion?.provincia,
                    pais: formData.direccion?.ubicacion?.pais
                },
                descripcion: formData?.direccion?.descripcion,
            },
            imagenPerfil: formData?.imagenPerfil,
            credenciales: {
                password: credentials?.password,
                email: credentials?.email
            }
        };

        createUser(usuario)
            .then(() => setShowModal(true))
            .catch(() => setError("Error al crear el usuario"))
            .finally(() => setLoading(false));

    };


    return (
        <div className="auth-right register" role="form" aria-label="Formulario de creación de cuenta">
            {error && (
                <div className="toast toast-error">
                    {error}
                    <span className="toast-close" onClick={() => setError(null)}>×</span>
                </div>
            )}

            <div className="auth-form-container">
                <h2 className="auth-title" id="register-title">Crear Cuenta</h2>
                <p className="auth-subtitle">Completa tus datos para registrarte</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {/* 1. Nombre completo */}
                    <FormInput
                        label="Nombre Completo"
                        name="nombre"
                        type="text"
                        placeholder="Juan Pérez"
                        value={formData.nombre}
                        onChange={handleChange}
                        Icon={FaUser}
                        required
                    />

                    {/* 2. Email */}
                    <FormInput
                        label="Correo Electrónico"
                        name="email"
                        type="email"
                        placeholder="ejemplo@correo.com"
                        value={credentials.email}
                        onChange={handleCredentialsChange}
                        Icon={FaEnvelope}
                        required
                    />

                    {/* 3. Teléfono */}
                    <FormInput
                        label="Teléfono"
                        name="telefono"
                        type="text"
                        placeholder="1112345678"
                        value={formData.telefono}
                        onChange={handleChange}
                        Icon={FaPhoneAlt}
                        required
                    />

                    {/* 4. Rol */}
                    <RoleSelector formData={formData} setFormData={setFormData} />

                    {/* 5. Contraseña */}
                    <FormInput
                        label="Contraseña"
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        value={credentials.password}
                        onChange={handleCredentialsChange}
                        Icon={FaLock}
                        error={passwordError}
                        required
                    />

                    <InteractiveMap
                        formData={formData}
                        setFormData={setFormData}
                    />

                    <ProfileUpload
                        imagenPerfil={formData.imagenPerfil}
                        setImagenPerfil={(file) => setFormData({ ...formData, imagenPerfil: file })}
                    />

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? "Creando cuenta..." : "Crear Cuenta"}
                        {loading && <div className="spinner"></div>}
                    </button>
                </form>


                <Modal
                    show={showModal}
                    onClose={() => setShowModal(false)}
                    title="Registro exitoso"
                >
                    <p>¡Tu cuenta se creó correctamente!</p>
                </Modal>

                <div className="auth-divider"><span>o</span></div>

                <p className="auth-switch">
                    ¿Ya tienes una cuenta? <Link to="/login" className="auth-link">Inicia sesión aquí</Link>
                </p>
            </div>
        </div>
    );
};

export default RightPanel;