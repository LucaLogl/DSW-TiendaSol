import React, { useState, useEffect } from "react";
import "./ProductoDetalle.css";
import { useParams, useNavigate } from "react-router-dom";
import ProductCarousel from "../../components/ProductCarousel/ProductCarousel";
import CantidadSelector from "../../components/CantidadSelector/CantidadSelector";
import {useCart} from "../../contexts/CartContext.jsx";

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
        // Simulación de datos - reemplazar con llamada a API
        const productoEjemplo = {
            id: productoId,
            nombre: 'Laptop Pro 15" - Intel i7',
            descripcion: "Pantalla Full HD, 16GB RAM, 512GB SSD",
            precio: 1299.999,
            moneda: "USD",
            stock: 15,
            categoria: "Electrónica",
            vendedor: {
                nombre: "TechStore",
                id: "vendor123",
                logo: null
            },
            imagenes: [
                "/path/to/image1.jpg",
                "/path/to/image2.jpg",
                "/path/to/image3.jpg",
                "/path/to/image4.jpg"
            ],
            descripcionDetallada: "Laptop profesional de última generación diseñada para usuarios exigentes que buscan rendimiento y portabilidad. Perfecta para trabajo, diseño gráfico, edición de video y gaming.",
            caracteristicas: [
                "Procesador Intel Core i7 de 11va generación",
                "Memoria RAM DDR4 de 16GB (expandible hasta 32GB)",
                "Disco SSD NVMe de 512GB de alta velocidad",
                'Pantalla Full HD IPS de 15.6" con tecnología anti-reflejo',
                "Tarjeta gráfica NVIDIA GeForce GTX 1650 (4GB GDDR6)",
                "Batería de larga duración (hasta 10 horas de uso)",
                "Teclado retroiluminado con diseño ergonómico",
                "Sistema operativo Windows 11 Pro incluido"
            ]
        };
        setProducto(productoEjemplo);
    };
    const [cantidad, setCantidad] = useState(cart.obtenerCantidad(producto));

    const handleAgregarCarrito = () => {
        cart.agregarProducto(producto)
    };

    const handleComprarAhora = () => {
        console.log(`Comprando ${cantidad} unidades`);
        // Aquí irá la lógica para comprar directamente
        navigate("/checkout");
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