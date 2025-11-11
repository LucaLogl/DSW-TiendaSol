import React, { useState } from "react";
import "./CrearProducto.css";
import { useNavigate } from "react-router-dom";
import CancelButton from "../../components/crearProducto/cancelButton/CancelButton.jsx";
import SubmitButton from "../../components/crearProducto/submitButton/SubmitButton.jsx";
import ModalConfirm from "../../components/commons/modalConfirm/ModalConfirm.jsx";
import { crearProducto } from "../../services/ProductService.js";
import {useAuth} from "../../contexts/AuthContext.jsx";

const CrearProducto = () => {

    const { user } = useAuth();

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
    const [errorMsg, setErrorMsg] = useState("");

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
        setErrorMsg("");

        // Creamos el objeto para enviar al backend
        const productoData = {
            vendedor: user.id, // o traelo del contexto/auth
            nombre: formData.nombre,
            descripcion: formData.descripcion,
            categorias: [formData.categoria],
            stock: Number(formData.stock),
            precio: Number(formData.precio),
            moneda: formData.moneda,
            imagenes: formData.imagenes.map((file) => file.name), // o URLs si ya se subieron
        };

        // Llamada al service (devuelve una promesa)
        crearProducto(productoData)
            .then((nuevoProducto) => {
                setNuevoProductoId(nuevoProducto.id);
                setOpenConfirm(true);
            })
            .catch((error) => {
                console.error("Error al crear producto:", error);
                setErrorMsg("No se pudo crear el producto. Intente nuevamente.");
            });
    };

    const handleCancel = () => navigate("/");

    const handleCloseConfirm = () => setOpenConfirm(false);

    return (
        <div className="crear-producto-container" role="main">
            <div className="crear-producto-card">
                <h2 className="crear-producto-title">Crear Nuevo Producto</h2>

                <form className="crear-producto-form" onSubmit={handleSubmit}>
                    {/* Nombre */}
                    <div className="form-group">
                        <label htmlFor="nombre">Nombre del Producto</label>
                        <input
                            id="nombre"
                            name="nombre"
                            type="text"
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
                            value={formData.descripcion}
                            onChange={handleChange}
                            required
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
                                id="stock"
                                name="stock"
                                type="number"
                                min="1"
                                value={formData.stock}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Precio y Moneda */}
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="precio">Precio</label>
                            <input
                                id="precio"
                                name="precio"
                                type="number"
                                min="1"
                                value={formData.precio}
                                onChange={handleChange}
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
                            >
                                <option value="DOLAR_USA">Dólar</option>
                                <option value="PESOS_ARG">Pesos Argentinos</option>
                                <option value="REAL">Real</option>
                            </select>
                        </div>
                    </div>

                    {/* Imágenes */}
                    <div className="form-group">
                        <label>Imágenes del Producto</label>
                        <input
                            type="file"
                            multiple
                            onChange={handleImageUpload}
                            accept="image/*"
                        />
                        {formData.imagenes.length > 0 && (
                            <div className="images-preview">
                                {formData.imagenes.map((img, i) => (
                                    <img
                                        key={i}
                                        src={URL.createObjectURL(img)}
                                        alt={`preview-${i}`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Error */}
                    {errorMsg && <p className="error-message">{errorMsg}</p>}

                    {/* Botones */}
                    <div className="form-actions">
                        <CancelButton handle={handleCancel} text="Cancelar" />
                        <SubmitButton handle={handleSubmit} text="Crear Producto" />
                    </div>

                    {/* Modal */}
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
