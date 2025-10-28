import ItemCarrito from "../../components/itemCarrito/ItemCarrito.jsx";
import React from 'react';
import { MapPin, RotateCw } from 'lucide-react';
import { useCart } from "../../contexts/CartContext.jsx";
import "./Carrito.css";


const UbicacionCard = ({ direccion, onCambiar }) => {
    return (
        <div className="ubicacion-card">
            <div className="ubicacion-header">
                <div className="ubicacion-icono-mapa">
                    <div className="mapa-placeholder">🗺️</div>
                </div>
                <div className="ubicacion-info">
                    <h3 className="ubicacion-titulo">Dirección de Entrega</h3>
                    <div className="ubicacion-direccion">
                        <MapPin size={16} className="ubicacion-pin" />
                        <span>{direccion}</span>
                    </div>
                </div>
            </div>
            <button className="ubicacion-cambiar" onClick={onCambiar}>
                <RotateCw size={20} />
            </button>
        </div>
    );
};

const Carrito = () => {
    const { carrito, agregarProducto, eliminarProducto } = useCart();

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
                    {itemsCarrito.map(({ producto, cantidad }) => (
                        <ItemCarrito
                            key={producto.id}
                            producto={producto}
                            cantidad={cantidad}
                            onCantidadChange={handleCantidadChange}
                            onEliminar={handleEliminar}
                        />
                    ))}
                </div>

                {/* Separador */}
                <div className="carrito-separador"></div>

                {/* Ubicación */}
                <UbicacionCard
                    direccion="Av. Corrientes 1234, Hurlingham"
                    onCambiar={handleCambiarUbicacion}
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