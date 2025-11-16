import React, { useState } from "react";
import {Link, useNavigate} from "react-router-dom";
import { FaUser, FaEnvelope, FaPhoneAlt, FaLock } from 'react-icons/fa';
import FormInput from "../commons/FormInput.jsx";
import RoleSelector from "./RoleSelector";
import InteractiveMap from "./mapaInteractivo/MapaInteractivo.jsx";
import "./Auth.css";
import ProfileUpload from './profileUpload/ProfileUpload.jsx';
import { createUser } from "../../services/UsersService.js";
import Modal from "../commons/modal/Modal.jsx";

const RightPanel = ({ formData, credentials, handleChange, handleCredentialsChange, setFormData, passwordError,
                        setPasswordError }) => {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        // Nombre
        if (!formData.nombre?.trim()) {
            newErrors.nombre = "El nombre es obligatorio.";
        }

        // Email
        if (!credentials.email?.trim()) {
            newErrors.email = "El correo electrónico es obligatorio.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.email)) {
            newErrors.email = "Ingresa un correo electrónico válido.";
        }

        // Teléfono
        if (!formData.telefono?.trim()) {
            newErrors.telefono = "El teléfono es obligatorio.";
        } else if (!/^\d{8,15}$/.test(formData.telefono)) {
            newErrors.telefono = "El teléfono debe contener solo números (mínimo 8 dígitos).";
        }

        // Rol
        if (!formData.tipo) {
            newErrors.tipo = "Debes seleccionar un rol.";
        }

        // Contraseña
        if (!credentials.password?.trim()) {
            newErrors.password = "La contraseña es obligatoria.";
        }

        // Dirección mínima (calle y altura)
        if (!formData?.direccion?.calle?.trim() || !formData?.direccion?.altura) {
            newErrors.direccion = "La dirección debe tener al menos calle y altura.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(null);

        if (!validateForm()) return;

        setLoading(true);

        const usuario = {
            nombre: formData.nombre,
            telefono: Number(formData.telefono),
            tipo: formData.tipo.toUpperCase(),
            direccion: {
                calle: formData?.direccion?.calle,
                altura: Number(formData?.direccion?.altura),
                codigoPostal: formData?.direccion?.codigoPostal,
                ubicacion: {
                    ciudad: formData?.direccion?.ubicacion?.ciudad,
                    provincia: formData?.direccion?.ubicacion?.provincia,
                    pais: formData?.direccion?.ubicacion?.pais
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

    const handleClose = () => {
        setShowModal(false);
        navigate("/login");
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

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                    {/* 1. Nombre completo */}
                    <div className="form-group">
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
                        {errors.nombre && <p className="input-error">{errors.nombre}</p>}
                    </div>

                    {/* 2. Email */}
                    <div className="form-group">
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
                        {errors.email && <p className="input-error">{errors.email}</p>}
                    </div>

                    {/* 3. Teléfono */}
                    <div className="form-group">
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
                        {errors.telefono && <p className="input-error">{errors.telefono}</p>}
                    </div>

                    {/* 4. Rol */}
                    <div className="form-group">
                        <RoleSelector formData={formData} setFormData={setFormData} />
                        {errors.tipo && <p className="input-error">{errors.tipo}</p>}
                    </div>

                    {/* 5. Contraseña */}
                    <div className="form-group">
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
                        {(errors.password || passwordError) && (
                            <p className="input-error">{errors.password || passwordError}</p>
                        )}
                    </div>

                    {/* 6. Dirección */}
                    <div className="form-group">
                        <InteractiveMap formData={formData} setFormData={setFormData} />
                        {errors.direccion && <p className="input-error">{errors.direccion}</p>}
                    </div>

                    {/* 7. Imagen de perfil */}
                    <ProfileUpload
                        imagenPerfil={formData.imagenPerfil}
                        setImagenPerfil={(file) => setFormData({ ...formData, imagenPerfil: file })}
                    />

                    {/* Botón */}
                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? "Creando cuenta..." : "Crear Cuenta"}
                        {loading && <div className="spinner"></div>}
                    </button>
                </form>

                <Modal
                    show={showModal}
                    onClose={() => handleClose()}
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
