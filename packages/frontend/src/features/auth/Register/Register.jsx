import React, { useState } from "react";
import "./Register.css";
import logo from '../../../assets/logo-color.png';
import HeaderPanel from "../../../components/auth/HeaderPanel.jsx";
import RightPanel from "../../../components/auth/RightPanel.jsx";
import FooterAuth from "../../../components/auth/FooterAuth.jsx";

const Register = () => {
    const [passwordError, setPasswordError] = useState(null);
    const [formData, setFormData] = useState({
        nombre: "",
        tipo: "",
        telefono: "",
        direccion: {
            calle: "",
            altura: "",
            codigoPostal: "",
            descripcion: "",
            ubicacion: {
                ciudad: "",
                provincia: "",
                pais: ""
            }
        },
        ubicacionMapa: { lat: -34.6037, lng: -58.3816 },
        imagenPerfil: ""
    });


    const [credentials, setCredentials] = useState({
        password: "",
        email: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name in formData.direccion || name in formData.direccion.ubicacion) {
            setFormData({
                ...formData,
                direccion: {
                    ...formData.direccion,
                    ubicacion: {
                        ...formData.direccion.ubicacion,
                        [name]: value
                    },
                    ...(name in formData.direccion ? { [name]: value } : {})
                }
            });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleCredentialsChange = (e) => {
        const { name, value } = e.target;

        setCredentials({ ...credentials, [name]: value });
        if (name === "password") {
            if (value.length < 6) {
                setPasswordError("La contraseña debe tener al menos 6 caracteres");
            } else {
                setPasswordError(null);
            }
        }
    };

    return (
        <div className="auth-container">
            <HeaderPanel logo={logo} />
            <div className="auth-content fade-in">
                <RightPanel
                    formData={formData}
                    credentials={credentials}
                    handleChange={handleChange}
                    handleCredentialsChange={handleCredentialsChange}
                    setFormData={setFormData}
                    passwordError={passwordError}
                    setPasswordError={setPasswordError}
                />
            </div>

            <FooterAuth />
        </div>
    );
};

export default Register;
