import React from "react";
import { FaCartPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import ItemCarrito from "../../components/carrito/itemCarrito/ItemCarrito.jsx";
import DireccionEntregaCard from "../../components/commons/direccionEntregaCard/DireccionEntregaCard.jsx";
import {useState} from "react";

import ModalConfirm from "../../components/commons/modalConfirm/ModalConfirm.jsx";

import "./Carrito.css";

const Carrito = () => {
    const { carrito, total, agregarProducto, eliminarProducto, actualizarCantidad } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [openConfirm, setOpenConfirm] = useState(false);

    const handleCantidadChange = (productoId, nuevaCantidad) => {
        const cantidadNum = Number(nuevaCantidad) || 0;
        actualizarCantidad(productoId, cantidadNum);
    };

    const handleEliminar = (productoId) => {
        eliminarProducto(productoId);
    };

    const handleCambiarUbicacion = () => {
        // Si el usuario no está logueado, redirigimos al login
        if (!user) {
            navigate("/login", { replace: true });
            return;
        }

        // Si está logueado, podría ir a una pantalla de direcciones
        navigate("/usuario/direcciones");
    };

    const handleRealizarPedido = () => {
        if (!user) {
            navigate("/login", { replace: true });
            return;
        }

        if (carrito.size === 0) {
            alert("Tu carrito está vacío.");
            return;
        }

        // Redirigimos a la pantalla de confirmación de pedido
        handleOpenConfirm();
    };

    const handleOpenConfirm = () => {
        setOpenConfirm(true);
    }

    const handleCloseConfirm = () => {
        setOpenConfirm(false);
    }

   // const itemsCarrito = Array.from(carrito.values());
    const itemsCarrito = carrito;
    return (
        <div className="carrito-page" role="main" aria-label="Página del carrito de compras">
            <div className="carrito-container">

                <h1 className="carrito-titulo">Carrito de Compras</h1>

                {/* Lista de items */}
                <div
                    className="carrito-items"
                    role="list"
                    aria-label="Lista de productos en el carrito"
                >
                    {itemsCarrito.length === 0 ? (
                        <div
                            className="carrito-empty"
                            role="alert"
                            aria-live="polite"
                        >
                            <FaCartPlus aria-hidden="true" color={"#444"} size={32} />
                            <h2>No hay productos en el carrito</h2>
                            <p>Agrega productos desde la tienda para comenzar.</p>
                            <button
                                className="btn-seguir-comprando"
                                onClick={() => navigate("/vendedores/search", { replace: true })}
                                aria-label="Seguir comprando productos"
                            >
                                Seguir comprando
                            </button>
                        </div>
                    ) : (


                        itemsCarrito.map((item) => (
                            <ItemCarrito
                                key={item.id}
                                producto={item}
                                cantidad={item.cantidad}
                                onCantidadChange={handleCantidadChange}
                                onEliminar={handleEliminar}
                                aria-label={`Producto ${item.nombre}, cantidad ${item.cantidad}`}
                            />
                        ))
                    )}
                </div>

                {/* Dirección de entrega */}
                <DireccionEntregaCard
                    direccion={user ? user.direccion.calle + ", " + user.direccion.altura + ", " + user.direccion.ubicacion.ciudad : null}
                    handleOnChange={handleCambiarUbicacion}
                    showActions={true}
                    aria-label="Dirección de entrega seleccionada"
                />

                {/* Total */}
                <div className="carrito-total" aria-label={`Total del carrito ${total} pesos`}>
                    <span className="total-label">Total:</span>
                    <span className="total-valor">${total}</span>
                </div>

                <button
                    className="btn-realizar-pedido"
                    onClick={handleRealizarPedido}
                    aria-label="Realizar pedido con los productos seleccionados"
                >
                    Realizar Pedido
                </button>

                <ModalConfirm open={openConfirm} handleClose={handleCloseConfirm} />


            </div>
        </div>
    );
};

export default Carrito;
