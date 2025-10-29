import React, { useState, useEffect } from "react";
import "./ProductoDetalle.css";
import { useParams, useNavigate } from "react-router-dom";
import ProductCarousel from "../../components/ProductCarousel/ProductCarousel";
import CantidadSelector from "../../components/CantidadSelector/CantidadSelector";
import {useCart} from "../../contexts/CartContext.jsx";
import {fetchProducto, obtenerProductoPorId} from "../../services/ProductService.js";
import VendedorCardProduct from "../../components/vendedorCardProduct/VendedorCardProduct.jsx";
import {getUser} from "../../services/UsersService.js";

const ProductoDetalle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [producto, setProducto] = useState(null);
    const [vendedor, setVendedor] = useState(null);
    const cart = useCart();


    useEffect(() => {
        cargarProducto(id);

    }, [id]);

    const cargarProducto = (id) => {
        fetchProducto(id)
            .then(producto => setProducto(producto))
            .catch(error => console.log(error));
    };
    const [cantidad, setCantidad] = useState(1);

    const handleAgregarCarrito = () => {
        cart.agregarProducto(producto, cantidad)
    };

    const handleComprarAhora = () => {
        console.log(`Comprando ${cantidad} unidades`);
        navigate("/carrito");
    };

    const fetchVendedor = () => {
        getUser("68e173b43b1400c7d562e193")
            .then(data => {
                setVendedor(data)
                console.log("Vendedor cargado:", data);

            })
            .catch((err) => console.error("Error al cargar vendedor:", err))
    };

    useEffect(() => {
        if (producto?.vendedor) {
            fetchVendedor();
        }
    }, [producto]);

    const handleVerTienda = () => {
        navigate(`/productos/${vendedor.id}/search`);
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
                <span onClick={() => navigate(`/productos/${producto.vendedor.id}/search`)}>{producto.vendedor.nombre}</span>
                <span> › </span>
                <span className="breadcrumb-active">{producto.nombre}</span>
            </div>

            <div className="producto-content">
                {/* Columna Izquierda - Imágenes */}
                <div className="producto-left">
                    <ProductCarousel producto={producto} />
                </div>

                {/* Columna Derecha - Información */}
                <div className="producto-right">
                    <div className="producto-info-card">
                        <h1 className="producto-titulo">{producto.nombre}</h1>
                        <p className="producto-descripcion-corta">{producto.titulo}</p>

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
                        <VendedorCardProduct
                            handleVerTienda={handleVerTienda}
                            vendedor={vendedor}
                        />

                        {/* Descripción del Producto */}
                        <div className="producto-descripcion">
                            <h3>Descripción del Producto</h3>
                            <p>{producto.descripcion}</p>

                            <h4>Características principales:</h4>
                            <ul>
                                {producto.categorias.map((caracteristica, index) => (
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