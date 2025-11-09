import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import logo from '../../../assets/logo-color.png';
import { useAuth } from "../../../contexts/AuthContext.jsx";
import { motion } from "framer-motion";
import LeftPanel from "../../../components/auth/LeftPanel.jsx";
import RightLoginPanel from "../../../components/auth/RightLoginPanel.jsx";
import FooterAuth from "../../../components/auth/FooterAuth.jsx";

const Login = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const auth = useAuth();

    return (
        <div className="auth-container">
            <div className="auth-wrapper">
                <motion.div
                    className="auth-left-motion"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <LeftPanel logo={logo} />
                </motion.div>

                <motion.div
                    className="auth-right-motion"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <RightLoginPanel
                        formData={formData}
                        setFormData={setFormData}
                        error={error}
                        setError={setError}
                        navigate={navigate}
                        auth={auth}
                    />
                </motion.div>
            </div>
            <FooterAuth />
        </div>
    );
};

export default Login;
