import ItemCarrito from "../../components/itemCarrito/ItemCarrito.jsx";
import React from 'react';
import { MapPin, RotateCw } from 'lucide-react';
import { useCart } from "../../contexts/CartContext.jsx";
import { FaCartPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import {useAuth} from "../../contexts/AuthContext.jsx";

import "./Carrito.css";
import DireccionEntregaCard from "../../components/direccionEntregaCard/DireccionEntregaCard.jsx";

const Carrito = () => {
    const { carrito, agregarProducto, eliminarProducto } = useCart();
    const { user } = useAuth();

    const navigate = useNavigate();

    const handleCantidadChange = (productoId, nuevaCantidad) => {
        agregarProducto(productoId, nuevaCantidad);
    };

    const handleEliminar = (productoId) => {
       eliminarProducto(productoId);
    };

    const handleCambiarUbicacion = () => {
        console.log('Cambiar ubicación');
        // Aquí abrirías un modal o navegarías a la página de direcciones
    };

    const handleRealizarPedido = () => {
        console.log('Realizar pedido');
        // Aquí procesarías el pedido
    };

    // Calcular total
    const total = Array.from(carrito.values()).reduce((sum, item) => {
        return sum + (item.producto.precio * item.cantidad);
    }, 0);

    const itemsCarrito = Array.from(carrito.values());

    return (
        <div className="carrito-page">
            <div className="carrito-container">
                <h1 className="carrito-titulo">Carrito de Compras</h1>

                {/* Lista de items */}
                <div className="carrito-items">
                    {itemsCarrito.length === 0 ? (
                        <div className="carrito-empty">
                            <FaCartPlus color={"#444"} size={32} />
                            <h2>No hay productos en el carrito</h2>
                            <p>Agrega productos desde la tienda para comenzar.</p>
                            <button
                                className="btn-seguir-comprando"
                                onClick={() => {
                                    navigate("/vendedores/search");
                                }}
                            >
                                Seguir comprando
                            </button>
                        </div>
                    ) : (
                        itemsCarrito.map(({ producto, cantidad }) => (
                            <ItemCarrito
                                key={producto.id}
                                producto={producto}
                                cantidad={cantidad}
                                onCantidadChange={handleCantidadChange}
                                onEliminar={handleEliminar}
                            />
                        ))
                    )}
                </div>

                {/* Separador */}
                <div className="carrito-separador"></div>

                {/* Ubicación */}
                <DireccionEntregaCard
                    direccion={user ? user.direccion : null}
                    handleOnChange={handleCambiarUbicacion}
                    showActions={true}
                />

                {/* Separador */}
                <div className="carrito-separador"></div>

                {/* Total */}
                <div className="carrito-total">
                    <span className="total-label">Total:</span>
                    <span className="total-valor">${total}</span>
                </div>

                {/* Botón realizar pedido */}
                <button className="btn-realizar-pedido" onClick={handleRealizarPedido}>
                    Realizar Pedido
                </button>
            </div>
        </div>
    );
};

export default Carrito;