import React, { useState } from "react";
import "./CrearProducto.css";
import { useNavigate } from "react-router-dom";
import CancelButton from "../../components/buttons/CancelButton.jsx";
import SubmitButton from "../../components/buttons/SubmitButton.jsx";

const CrearProducto = () => {
    const [formData, setFormData] = useState({
        nombre: "",
        descripcion: "",
        categoria: "",
        stock: "",
        precio: "",
        moneda: "USD",
        imagenes: [],
    });

    const navigate = useNavigate();

    const categorias = [
        "Electrónica",
        "Moda",
        "Hogar",
        "Deportes",
        "Gaming",
        "Libros",
        "Juguetes",
        "Alimentos",
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        setFormData({ ...formData, imagenes: [...formData.imagenes, ...files] });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Datos del producto:", formData);
        // Aquí irá la lógica para enviar al backend
        navigate("/mis-productos"); // Redirige después de crear
    };

    const handleCancel = () => {
        navigate(-1); // Vuelve a la página anterior
    };

    return (
        <div className="crear-producto-container">
            <div className="crear-producto-card">
                <h2 className="crear-producto-title">Crear Nuevo Producto</h2>

                <form className="crear-producto-form" onSubmit={handleSubmit}>
                    {/* Nombre del Producto */}
                    <div className="form-group">
                        <label htmlFor="nombre">Nombre del Producto</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            placeholder="Ingrese el nombre del producto"
                            value={formData.nombre}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Descripción */}
                    <div className="form-group">
                        <label htmlFor="descripcion">Descripción</label>
                        <textarea
                            id="descripcion"
                            name="descripcion"
                            placeholder="Describa el producto en detalle"
                            value={formData.descripcion}
                            onChange={handleChange}
                            rows="4"
                            required
                        />
                    </div>

                    {/* Categoría y Stock en fila */}
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="categoria">Categoría</label>
                            <select
                                id="categoria"
                                name="categoria"
                                value={formData.categoria}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Seleccione una categoría</option>
                                {categorias.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="stock">Stock</label>
                            <input
                                type="number"
                                id="stock"
                                name="stock"
                                placeholder="Cantidad disponible"
                                value={formData.stock}
                                onChange={handleChange}
                                min="0"
                                required
                            />
                        </div>
                    </div>

                    {/* Precio y Moneda en fila */}
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="precio">Precio</label>
                            <input
                                type="number"
                                id="precio"
                                name="precio"
                                placeholder="0.00"
                                value={formData.precio}
                                onChange={handleChange}
                                step="0.01"
                                min="0"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="moneda">Moneda</label>
                            <select
                                id="moneda"
                                name="moneda"
                                value={formData.moneda}
                                onChange={handleChange}
                                required
                            >
                                <option value="USD">USD</option>
                                <option value="ARS">Peso</option>
                                <option value="BRL">Real</option>
                            </select>
                        </div>
                    </div>

                    {/* Imágenes del Producto */}
                    <div className="form-group">
                        <label>Imágenes del Producto</label>
                        <div className="image-upload-area">
                            <input
                                type="file"
                                id="imagenes"
                                name="imagenes"
                                accept="image/*"
                                multiple
                                onChange={handleImageUpload}
                                style={{ display: "none" }}
                            />
                            <label htmlFor="imagenes" className="upload-label">
                                <div className="upload-icon">+</div>
                                <p className="upload-text">Haz clic para subir</p>
                                <p className="upload-subtext">o arrastra y suelta</p>
                                <p className="upload-info">PNG, JPG (máx. 5MB)</p>
                            </label>
                        </div>

                        {/* Preview de imágenes subidas */}
                        {formData.imagenes.length > 0 && (
                            <div className="images-preview">
                                {formData.imagenes.map((img, index) => (
                                    <div key={index} className="image-preview-item">
                                        <img
                                            src={URL.createObjectURL(img)}
                                            alt={`Preview ${index + 1}`}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Botones de acción */}
                    <div className="form-actions">
                        <CancelButton className={"btn-cancel"} handle={handleCancel} text={"Cancelar"}/>
                        <SubmitButton className={"btn-crear"} handle={handleSubmit} text={"Crear Producto"}/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CrearProducto;

