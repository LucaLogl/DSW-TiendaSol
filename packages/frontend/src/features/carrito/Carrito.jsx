import ItemCarrito from "../../components/itemCarrito/ItemCarrito.jsx";
import React, { useContext } from 'react';
import { X, MapPin, RotateCw } from 'lucide-react';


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

const CarritoPage = () => {
    // Simular CartContext - en tu app real usarías useContext(CartContext)
    const carrito = new Map([
        [1, {
            producto: {
                id: 1,
                nombre: "Laptop Pro",
                precio: 1200,
                imagenes: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80"]
            },
            cantidad: 1
        }],
        [2, {
            producto: {
                id: 2,
                nombre: "Mouse Inalámbrico",
                precio: 50,
                imagenes: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80"]
            },
            cantidad: 2
        }]
    ]);

    const handleCantidadChange = (productoId, nuevaCantidad) => {
        console.log(`Cambiar cantidad del producto ${productoId} a ${nuevaCantidad}`);
        // Aquí actualizarías el CartContext
    };

    const handleEliminar = (productoId) => {
        console.log(`Eliminar producto ${productoId}`);
        // Aquí eliminarías del CartContext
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

export default CarritoPage;