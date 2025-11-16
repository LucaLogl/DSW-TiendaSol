import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaLink, FaUser } from "react-icons/fa";
import FormInput from "../../commons/FormInput.jsx";
import "./ProfileUpload.css";

const ProfileUpload = ({ imagenPerfil, setImagenPerfil }) => {
    const [preview, setPreview] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const validateImageUrl = (url) => {
        try {
            new URL(url);
        } catch {
            return { error: "El enlace no es válido.", cleanUrl: "" };
        }

        const cleanUrl = url.split("?")[0];
        const validExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
        const isValidExtension = validExtensions.some((ext) =>
            cleanUrl.toLowerCase().endsWith(ext)
        );

        if (!isValidExtension) {
            return {
                error: "Debe ser un enlace de imagen (.jpg, .png, .webp, .gif).",
                cleanUrl: "",
            };
        }

        return { error: "", cleanUrl };
    };

    const handleChange = (e) => {
        const url = e.target.value.trim();

        if (!url) {
            setImagenPerfil("");
            setPreview("");
            setError("");
            setLoading(false);
            return;
        }

        const { error: validationError, cleanUrl } = validateImageUrl(url);

        if (validationError) {
            setError(validationError);
            setPreview("");
            setImagenPerfil(url);
            setLoading(false);
        } else {
            setError("");
            setPreview("");
            setLoading(true);
            setImagenPerfil(cleanUrl);

            const img = new Image();
            img.src = cleanUrl;

            const showForAtLeast = (callback) => {
                const start = Date.now();
                return () => {
                    const elapsed = Date.now() - start;
                    const remaining = Math.max(0, 1000 - elapsed);
                    setTimeout(callback, remaining);
                };
            };

            img.onload = showForAtLeast(() => {
                setPreview(cleanUrl);
                setLoading(false);
            });

            img.onerror = showForAtLeast(() => {
                setError("No se pudo cargar la imagen.");
                setPreview("");
                setLoading(false);
            });
        }
    };

    useEffect(() => {
        if (!imagenPerfil) {
            setPreview("");
            setError("");
            setLoading(false);
        }
    }, [imagenPerfil]);

    return (
        <div className="profile-upload-row">
            {/* Vista previa / Spinner / Placeholder */}
            <div className="preview-wrapper" aria-label="Vista previa de imagen">
                <AnimatePresence mode="wait">
                    {loading && !error && (
                        <motion.div
                            key="loading"
                            className="preview-circle spinner"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        ></motion.div>
                    )}

                    {!loading && !error && preview && (
                        <motion.img
                            key="preview"
                            src={preview}
                            alt="Vista previa de la imagen de perfil"
                            className="preview-circle"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.25 }}
                        />
                    )}

                    {!loading && !preview && !error && (
                        <motion.div
                            key="placeholder"
                            className="preview-circle placeholder"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <FaUser size={32} color="#aaa" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Input y error */}
            <div className="input-wrapper">
                <FormInput
                    label="Imagen de perfil (opcional)"
                    name="imagenPerfil"
                    type="url"
                    placeholder="Pegá un enlace (https://...)"
                    value={imagenPerfil}
                    onChange={handleChange}
                    Icon={FaLink}
                    iconColor="var(--primary-blue)"
                    required={false}
                />
                {error && (
                    <motion.p
                        className="error-text"
                        role="alert"
                        aria-live="assertive"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        {error}
                    </motion.p>
                )}
            </div>
        </div>
    );
};

export default ProfileUpload;
