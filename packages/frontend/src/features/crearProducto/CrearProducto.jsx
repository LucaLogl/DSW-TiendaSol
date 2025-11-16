import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { crearProducto } from "../../services/ProductService.js";
import CancelButton from "../../components/crearProducto/cancelButton/CancelButton.jsx";
import SubmitButton from "../../components/crearProducto/submitButton/SubmitButton.jsx";
import ModalConfirm from "../../components/commons/modalConfirm/ModalConfirm.jsx";
import MultipleImageLinks from "../../components/crearProducto/multipleImageLinks/MultipleImageLinks.jsx";
import "./CrearProducto.css";
import ModalCancel from "../../components/crearProducto/modalCancel/ModalCancel.jsx";

const CrearProducto = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nombre: "",
        descripcion: "",
        categoria: "",
        stock: "",
        precio: "",
        moneda: "PESOS_ARG",
        imagenes: [],
    });

    const [openCancelConfirm, setOpenCancelConfirm] = useState(false);

    const handleOpenCancelConfirm = () => setOpenCancelConfirm(true);
    const handleCloseCancelConfirm = () => setOpenCancelConfirm(false);
    const handleConfirmCancel = () => {
        setOpenCancelConfirm(false);
        navigate("/"); // ir a homepage
    };

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [openConfirm, setOpenConfirm] = useState(false);
    const [nuevoProductoId, setNuevoProductoId] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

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

    const validateField = (name, value) => {
        switch (name) {
            case "nombre":
                if (!value.trim()) return "El nombre es obligatorio";
                if (value.trim().length < 3) return "El nombre debe tener al menos 3 caracteres";
                return "";

            case "descripcion":
                if (!value.trim()) return "La descripción es obligatoria";
                if (value.trim().length < 10) return "La descripción debe tener al menos 10 caracteres";
                return "";

            case "categoria":
                if (!value) return "Debe seleccionar una categoría";
                return "";

            case "stock":
                if (!value) return "El stock es obligatorio";
                if (isNaN(value) || value <= 0) return "El stock debe ser un número mayor a 0";
                if (!Number.isInteger(Number(value))) return "El stock debe ser un número entero";
                return "";

            case "precio":
                if (!value) return "El precio es obligatorio";
                if (isNaN(value) || value <= 0) return "El precio debe ser un número mayor a 0";
                return "";

            default:
                return "";
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        // Validar en tiempo real si el campo ya fue tocado
        if (touched[name]) {
            const error = validateField(name, value);
            setErrors({ ...errors, [name]: error });
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched({ ...touched, [name]: true });
        const error = validateField(name, value);
        setErrors({ ...errors, [name]: error });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Marcar todos los campos como tocados
        const allTouched = {
            nombre: true,
            descripcion: true,
            categoria: true,
            stock: true,
            precio: true,
        };
        setTouched(allTouched);

        // Validar todos los campos
        const newErrors = {};
        Object.keys(allTouched).forEach((field) => {
            const error = validateField(field, formData[field]);
            if (error) newErrors[field] = error;
        });

        setErrors(newErrors);

        // Si hay errores, no enviar
        if (Object.keys(newErrors).length > 0) {
            return;
        }

        setIsSubmitting(true);

        const productoData = {
            vendedor: user.id,
            nombre: formData.nombre,
            descripcion: formData.descripcion,
            categorias: [formData.categoria],
            stock: Number(formData.stock),
            precio: Number(formData.precio),
            moneda: formData.moneda,
            imagenes: formData.imagenes.map((file) => file.name),
        };

        crearProducto(productoData)
            .then((nuevoProducto) => {
                setNuevoProductoId(nuevoProducto.id);
                setOpenConfirm(true);
                setIsSubmitting(false);
            })
            .catch((error) => {
                console.error("Error al crear producto:", error);
                setErrors({ submit: "No se pudo crear el producto. Intente nuevamente." });
                setIsSubmitting(false);
            });
    };

    const handleCancel = () => navigate("/");
    const handleCloseConfirm = () => setOpenConfirm(false);

    return (
        <div className="crear-producto-container" role="main">
            <div className="crear-producto-card">
                <h2 className="crear-producto-title">Crear Nuevo Producto</h2>

                <form className="crear-producto-form" onSubmit={handleSubmit} noValidate>
                    {/* Nombre */}
                    <div className={`form-group ${errors.nombre && touched.nombre ? 'has-error' : ''} ${formData.nombre && !errors.nombre ? 'has-success' : ''}`}>
                        <label htmlFor="nombre">Nombre del Producto *</label>
                        <input
                            id="nombre"
                            name="nombre"
                            type="text"
                            value={formData.nombre}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.nombre && touched.nombre ? 'error' : ''}
                        />
                        {errors.nombre && touched.nombre && (
                            <span className="error-text">{errors.nombre}</span>
                        )}
                    </div>

                    {/* Descripción */}
                    <div className={`form-group ${errors.descripcion && touched.descripcion ? 'has-error' : ''} ${formData.descripcion && !errors.descripcion ? 'has-success' : ''}`}>
                        <label htmlFor="descripcion">Descripción *</label>
                        <textarea
                            id="descripcion"
                            name="descripcion"
                            value={formData.descripcion}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.descripcion && touched.descripcion ? 'error' : ''}
                        />
                        {errors.descripcion && touched.descripcion && (
                            <span className="error-text">{errors.descripcion}</span>
                        )}
                    </div>

                    {/* Categoría y Stock */}
                    <div className="form-row">
                        <div className={`form-group ${errors.categoria && touched.categoria ? 'has-error' : ''} ${formData.categoria && !errors.categoria ? 'has-success' : ''}`}>
                            <label htmlFor="categoria">Categoría *</label>
                            <select
                                id="categoria"
                                name="categoria"
                                value={formData.categoria}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={errors.categoria && touched.categoria ? 'error' : ''}
                            >
                                <option value="">Seleccione una categoría</option>
                                {categorias.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                            {errors.categoria && touched.categoria && (
                                <span className="error-text">{errors.categoria}</span>
                            )}
                        </div>

                        <div className={`form-group ${errors.stock && touched.stock ? 'has-error' : ''} ${formData.stock && !errors.stock ? 'has-success' : ''}`}>
                            <label htmlFor="stock">Stock *</label>
                            <input
                                id="stock"
                                name="stock"
                                type="number"
                                min="1"
                                value={formData.stock}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={errors.stock && touched.stock ? 'error' : ''}
                            />
                            {errors.stock && touched.stock && (
                                <span className="error-text">{errors.stock}</span>
                            )}
                        </div>
                    </div>

                    {/* Precio y Moneda */}
                    <div className="form-row">
                        <div className={`form-group ${errors.precio && touched.precio ? 'has-error' : ''} ${formData.precio && !errors.precio ? 'has-success' : ''}`}>
                            <label htmlFor="precio">Precio *</label>
                            <input
                                id="precio"
                                name="precio"
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={formData.precio}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={errors.precio && touched.precio ? 'error' : ''}
                            />
                            {errors.precio && touched.precio && (
                                <span className="error-text">{errors.precio}</span>
                            )}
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
                    <MultipleImageLinks
                        imagenes={formData.imagenes}
                        setImagenes={(imgs) => setFormData({...formData, imagenes: imgs})}
                    />

                    {/* Error General */}
                    {errors.submit && (
                        <div className="error-message-general">
                            {errors.submit}
                        </div>
                    )}

                    {/* Botones */}
                    <div className="form-actions">
                        <CancelButton handle={handleOpenCancelConfirm} text="Cancelar" />
                        <SubmitButton
                            handle={handleSubmit}
                            text={isSubmitting ? "Creando..." : "Crear Producto"}
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* Modal */}
                    <ModalConfirm
                        open={openConfirm}
                        handleClose={handleCloseConfirm}
                        context="producto"
                        navigateTo={`/productos/${nuevoProductoId ?? ""}`}
                    />

                    <ModalCancel
                        open={openCancelConfirm}
                        handleClose={handleCloseCancelConfirm}
                        handleConfirm={handleConfirmCancel}
                    />

                </form>
            </div>
        </div>
    );
};

export default CrearProducto;