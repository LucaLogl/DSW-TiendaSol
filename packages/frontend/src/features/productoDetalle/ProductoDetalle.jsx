import React, { useState, useEffect } from "react";
import "./ProductoDetalle.css";
import { useParams, useNavigate } from "react-router-dom";
import ProductCarousel from "../../components/ProductCarousel/ProductCarousel";
import CantidadSelector from "../../components/CantidadSelector/CantidadSelector";
import {useCart} from "../../contexts/CartContext.jsx";
import {obtenerProductoPorId} from "../../services/ProductService.js";

const ProductoDetalle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [producto, setProducto] = useState(null);
    const cart = useCart();


    useEffect(() => {
        // Aquí llamarías a tu API para obtener el producto
        cargarProducto(id);
    }, [id]);

    const cargarProducto = (productoId) => {
        obtenerProductoPorId(productoId)
        .then((data) => setProducto(data));
    };
    const [cantidad, setCantidad] = useState(1);

    const handleAgregarCarrito = () => {
        cart.agregarProducto(producto, cantidad)
    };

    const handleComprarAhora = () => {
        console.log(`Comprando ${cantidad} unidades`);
        // Aquí irá la lógica para comprar directamente
        navigate("/carrito");
    };

    const handleVerTienda = () => {
        navigate(`/tienda/${producto.vendedor.id}`);
    };

    if (!producto) {
        return <div className="loading">Cargando producto...</div>;
    }

    return (
        <div className="producto-detalle-container">
            {/* Breadcrumb */}
            <div className="breadcrumb">
                <span onClick={() => navigate("/")}>Inicio</span>
                <span> › </span>
                <span onClick={() => navigate(`/tienda/${producto.vendedor.id}`)}>{producto.vendedor.nombre}</span>
                <span> › </span>
                <span className="breadcrumb-active">{producto.nombre}</span>
            </div>

            <div className="producto-content">
                {/* Columna Izquierda - Imágenes */}
                <div className="producto-left">
                    <ProductCarousel imagenes={producto.imagenes} />
                </div>

                {/* Columna Derecha - Información */}
                <div className="producto-right">
                    <div className="producto-info-card">
                        <h1 className="producto-titulo">{producto.nombre}</h1>
                        <p className="producto-descripcion-corta">{producto.descripcion}</p>

                        {/* Precio */}
                        <div className="producto-precio-container">
                            <span className="precio-label">Precio:</span>
                            <span className="producto-precio">${producto.precio.toLocaleString('es-AR', { minimumFractionDigits: 3 })}</span>
                        </div>

                        {/* Stock */}
                        <div className="producto-stock">
                            <span className="stock-label">Disponibilidad:</span>
                            <span className="stock-badge">En stock ({producto.stock})</span>
                        </div>

                        {/* Cantidad */}
                        <div className="producto-cantidad">
                            <span className="cantidad-label">Cantidad:</span>
                            <CantidadSelector
                                cantidad={cantidad}
                                setCantidad={setCantidad}
                                max={producto.stock}
                            />
                        </div>

                        {/* Botones de Acción */}
                        <div className="producto-acciones">
                            <button className="btn-agregar-carrito" onClick={handleAgregarCarrito}>
                                🛒 Agregar al Carrito
                            </button>
                            <button className="btn-comprar-ahora" onClick={handleComprarAhora}>
                                Comprar Ahora
                            </button>
                        </div>

                        {/* Vendedor */}
                        <div className="producto-vendedor">
                            <span className="vendedor-label">Vendido por:</span>
                            <div className="vendedor-info">
                                <div className="vendedor-logo">
                                    {producto.vendedor.logo ? (
                                        <img src={producto.vendedor.logo} alt={producto.vendedor.nombre} />
                                    ) : (
                                        <span className="logo-placeholder">☀️</span>
                                    )}
                                </div>
                                <span className="vendedor-nombre">{producto.vendedor.nombre}</span>
                                <button className="btn-ver-tienda" onClick={handleVerTienda}>
                                    Ver Tienda
                                </button>
                            </div>
                        </div>

                        {/* Descripción del Producto */}
                        <div className="producto-descripcion">
                            <h3>Descripción del Producto</h3>
                            <p>{producto.descripcionDetallada}</p>

                            <h4>Características principales:</h4>
                            <ul>
                                {producto.caracteristicas.map((caracteristica, index) => (
                                    <li key={index}>{caracteristica}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductoDetalle;