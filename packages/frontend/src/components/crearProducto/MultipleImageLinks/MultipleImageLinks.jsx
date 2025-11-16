// MultiImageLinks.jsx
import { useState } from "react";
import { FaLink, FaPlus, FaTimes, FaImage } from "react-icons/fa";
import "./MultipleImageLinks.css";

const MultiImageLinks = ({ imagenes, setImagenes }) => {
    const [inputValue, setInputValue] = useState("");
    const [errors, setErrors] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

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
                cleanUrl: ""
            };
        }

        return { error: "", cleanUrl };
    };

    const handleAddImage = async () => {
        if (!inputValue.trim()) {
            setErrors(["Por favor ingresa al menos un enlace"]);
            return;
        }

        setIsLoading(true);
        const urls = inputValue.split(",").map((u) => u.trim()).filter(Boolean);
        let newErrors = [];
        let validImages = [];

        urls.forEach((url) => {
            const { error, cleanUrl } = validateImageUrl(url);
            if (error) {
                newErrors.push(`${url}: ${error}`);
            } else {
                validImages.push(cleanUrl);
            }
        });

        // Simular un pequeño delay para dar feedback visual
        await new Promise(resolve => setTimeout(resolve, 300));

        if (newErrors.length > 0) {
            setErrors(newErrors);
            setIsLoading(false);
        } else {
            setImagenes([...imagenes, ...validImages]);
            setInputValue("");
            setErrors([]);
            setIsLoading(false);
        }
    };

    const removeImage = (index) => {
        const newImages = imagenes.filter((_, i) => i !== index);
        setImagenes(newImages);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddImage();
        }
    };

    return (
        <div className="multi-image-links">
            <label className="multi-image-label">
                <FaImage className="label-icon" />
                Imágenes del Producto
            </label>

            <div className="input-container">
                <div className="input-wrapper">

                    <input
                        type="text"
                        className="image-url-input"
                        placeholder="Pegá uno o varios enlaces separados por coma (https://...)"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <button
                        type="button"
                        className={`btn-add-link ${isLoading ? 'loading' : ''}`}
                        onClick={handleAddImage}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span className="loading-spinner"></span>
                        ) : (
                            <>
                                <FaPlus className="btn-icon" />
                                Agregar
                            </>
                        )}
                    </button>
                </div>

                {errors.length > 0 && (
                    <div className="errors-container">
                        {errors.map((err, i) => (
                            <div key={i} className="error-item">
                                <span className="error-icon">⚠</span>
                                <span className="error-text">{err}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {imagenes.length > 0 && (
                <div className="images-section">
                    <div className="images-header">
                        <span className="images-count">
                            {imagenes.length} {imagenes.length === 1 ? 'imagen' : 'imágenes'}
                        </span>
                    </div>
                    <div className="images-preview">
                        {imagenes.map((url, i) => (
                            <div key={i} className="image-preview-item">
                                <div className="image-wrapper">
                                    <img
                                        src={url}
                                        alt={`preview-${i}`}
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'flex';
                                        }}
                                    />
                                    <div className="image-error-fallback" style={{display: 'none'}}>
                                        <FaImage />
                                        <span>Error al cargar</span>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    className="remove-image"
                                    onClick={() => removeImage(i)}
                                    title="Eliminar imagen"
                                >
                                    <FaTimes />
                                </button>
                                <div className="image-number">{i + 1}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {imagenes.length === 0 && (
                <div className="empty-state">
                    <FaImage className="empty-icon" />
                    <p className="empty-text">No hay imágenes agregadas</p>
                    <p className="empty-subtext">Agrega enlaces de imágenes para visualizar tu producto</p>
                </div>
            )}
        </div>
    );
};

export default MultiImageLinks;