import React, { useState } from "react";
import "./Auth.css";
import logo from '../../assets/logo-color.png';

import LeftPanel from "../../components/auth/LeftPanel.jsx";
import RightPanel from "../../components/auth/RightPanel.jsx";
import FooterAuth from "../../components/auth/FooterAuth.jsx";

const Register = () => {
    const [formData, setFormData] = useState({
        nombre: "",
        tipo: "",
        telefono: "",
        direccion: {
            calle: "",
            altura: "",
            codigoPostal: "",
            ciudad: "",
            provincia: "",
            pais: ""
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
        if (name in formData.direccion) {
            setFormData({
                ...formData,
                direccion: {
                    ...formData.direccion,
                    [name]: value
                }
            });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleCredentialsChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    return (
        <div className="auth-container">
            <div className="auth-wrapper fade-in">
                <LeftPanel logo={logo} />
                <RightPanel
                    formData={formData}
                    credentials={credentials}
                    handleChange={handleChange}
                    handleCredentialsChange={handleCredentialsChange}
                    setFormData={setFormData}
                />

            </div>
            <FooterAuth />
        </div>
    );
};

export default Register;
