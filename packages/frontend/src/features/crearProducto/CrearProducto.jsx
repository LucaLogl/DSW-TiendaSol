import React, { useState } from "react";
import "./CrearProducto.css";
import { useNavigate } from "react-router-dom";
import CancelButton from "../../components/crearProducto/cancelButton/CancelButton.jsx";
import SubmitButton from "../../components/crearProducto/submitButton/SubmitButton.jsx";
import { FaPlus } from 'react-icons/fa';
import ModalConfirm from "../../components/commons/modalConfirm/ModalConfirm.jsx";

const CrearProducto = () => {
    const [formData, setFormData] = useState({
        nombre: "",
        descripcion: "",
        categoria: "",
        stock: "",
        precio: "",
        moneda: "PESOS_ARG",
        imagenes: [],
    });

    const [openConfirm, setOpenConfirm] = useState(false);
    const [nuevoProductoId, setNuevoProductoId] = useState(null);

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

        setNuevoProductoId(1);
        setOpenConfirm(true);
    };

    const handleCancel = () => {
        navigate("/");
    };

    const handleCloseConfirm = () => {
        setOpenConfirm(false);
    }

    return (
        <div
            className="crear-producto-container"
            role="main"
            aria-labelledby="titulo-crear-producto"
        >
            <div
                className="crear-producto-card"
                role="form"
                aria-describedby="instrucciones-formulario"
            >
                <h2 id="titulo-crear-producto" className="crear-producto-title">
                    Crear Nuevo Producto
                </h2>

                <p id="instrucciones-formulario" className="visually-hidden">
                    Complete todos los campos requeridos para crear un nuevo producto.
                </p>

                <form
                    className="crear-producto-form"
                    onSubmit={handleSubmit}
                    aria-live="polite"
                >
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
                            aria-required="true"
                            aria-label="Nombre del producto"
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
                            aria-required="true"
                            aria-label="Descripción del producto"
                        />
                    </div>

                    {/* Categoría y Stock */}
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="categoria">Categoría</label>
                            <select
                                id="categoria"
                                name="categoria"
                                value={formData.categoria}
                                onChange={handleChange}
                                required
                                aria-required="true"
                                aria-label="Seleccionar categoría del producto"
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
                                aria-required="true"
                                aria-label="Cantidad disponible en stock"
                            />
                        </div>
                    </div>

                    {/* Precio y Moneda */}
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
                                aria-required="true"
                                aria-label="Precio del producto"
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
                                aria-required="true"
                                aria-label="Seleccionar moneda"
                            >
                                <option value="DOLAR">Dólar</option>
                                <option value="PESOS_ARG">Pesos Argentinos</option>
                                <option value="REAL">Real</option>
                            </select>
                        </div>
                    </div>

                    {/* Imágenes del Producto */}
                    <div className="form-group" aria-labelledby="label-imagenes">
                        <label id="label-imagenes">Imágenes del Producto</label>
                        <div
                            className="image-upload-area"
                            role="region"
                            aria-label="Subida de imágenes del producto"
                        >
                            <input
                                type="file"
                                id="imagenes"
                                name="imagenes"
                                accept="image/*"
                                multiple
                                onChange={handleImageUpload}
                                style={{ display: "none" }}
                                aria-describedby="instrucciones-imagenes"
                            />
                            <label
                                htmlFor="imagenes"
                                className="upload-label"
                                role="button"
                                tabIndex={0}
                                aria-controls="imagenes"
                                aria-label="Haz clic o arrastra para subir imágenes"
                            >
                                <FaPlus className="upload-icon" aria-hidden="true" />
                                <p className="upload-text">Haz clic para subir</p>
                                <p className="upload-subtext">o arrastra y suelta</p>
                                <p id="instrucciones-imagenes" className="upload-info">
                                    PNG, JPG (máx. 5MB)
                                </p>
                            </label>
                        </div>

                        {formData.imagenes.length > 0 && (
                            <div
                                className="images-preview"
                                role="list"
                                aria-label="Vista previa de imágenes cargadas"
                            >
                                {formData.imagenes.map((img, index) => (
                                    <div
                                        key={index}
                                        className="image-preview-item"
                                        role="listitem"
                                    >
                                        <img
                                            src={URL.createObjectURL(img)}
                                            alt={`Vista previa de imagen ${index + 1}`}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Botones */}
                    <div className="form-actions" role="group" aria-label="Acciones del formulario">
                        <CancelButton
                            className="btn-cancel"
                            handle={handleCancel}
                            text="Cancelar"
                            aria-label="Cancelar creación de producto"
                        />
                        <SubmitButton
                            className="btn-crear"
                            handle={handleSubmit}
                            text="Crear Producto"
                            aria-label="Crear nuevo producto"
                        />
                    </div>
                    {/* MODAL de Confirmación */}
                    <ModalConfirm
                        open={openConfirm}
                        handleClose={handleCloseConfirm}
                        context="producto"
                        navigateTo={`/productos/${nuevoProductoId ?? ""}`}
                    />
                </form>
            </div>
        </div>
    );
};

export default CrearProducto;
