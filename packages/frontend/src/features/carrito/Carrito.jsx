import React, {useEffect} from "react";
import { FaCartPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import ItemCarrito from "../../components/carrito/itemCarrito/ItemCarrito.jsx";
import DireccionEntregaCard from "../../components/commons/direccionEntregaCard/DireccionEntregaCard.jsx";
import {useState} from "react";

import ModalConfirm from "../../components/commons/modalConfirm/ModalConfirm.jsx";

import "./Carrito.css";
import ModalCambiarDireccion from "../../components/commons/modalCambiarDireccion/ModalCambiarDireccion.jsx";
import SuccessAlert from "../../components/notificaciones/successAlert/SuccessAlert.jsx";
import ErrorAlert from "../../components/productoDetalle/errorAlert/ErrorAlert.jsx";
import {realizarPedido} from "../../services/PedidosService.js";
import VendedorCardPedido from "../../components/pedidoDetalle/vendedorCardPedido/VendedorCardPedido.jsx";

const Carrito = () => {
    const { carrito, total, agregarProducto, eliminarProducto, actualizarCantidad, vaciarCarrito } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [openConfirm, setOpenConfirm] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [showAlert, setShowAlert] = useState(false);
    const [errorCart, setErrorCart] = useState(false);

    const [pedidoId, setPedidoId] = useState(null);


    const handleCantidadChange = (productoId, nuevaCantidad) => {
        const cantidadNum = Number(nuevaCantidad) || 0;
        actualizarCantidad(productoId, cantidadNum);
    };

    const handleEliminar = (productoId) => {
        eliminarProducto(productoId);
        setShowAlert(true);
    };

    const handleCambiarUbicacion = () => {
        if (!user) {
            navigate("/login", { replace: true });
            return;
        }

        handleOpenAddressSelect()
    };

    const handleRealizarPedido = () => {
        if (!user) {
            navigate("/login", { replace: true });
            return;
        }

        if (carrito.length === 0) {
            setErrorCart(true);
            //alert("Tu carrito está vacío.");
            return;
        }
        const vendedorId = carrito[0].vendedor;
        const moneda = carrito[0].moneda;
        const pedidoData = {
            comprador: user.id,
            vendedor: vendedorId,
            items: carrito.map(item => ({
                producto: item.id,
                cantidad: item.cantidad,
                precioUnitario: item.precio
            })),
            moneda: moneda,
            direccionEntregaSchema: {
                calle: user.direccion.calle,
                altura: user.direccion.altura,
                codigoPostal: user.direccion.codigoPostal,
                ubicacion: {
                    ciudad: user.direccion.ubicacion?.ciudad,
                    provincia: user.direccion.ubicacion?.provincia,
                    pais: user.direccion.ubicacion?.pais
                },
                descripcion: user.direccion.descripcion || ""
            }
        };

        realizarPedido(pedidoData)
            .then((response) => {
                const pedidoId = response.id || response._id;
                setPedidoId(pedidoId);

                handleOpenConfirm();
            })
            .then(() => {
                vaciarCarrito();
            })
            .catch((error) => {

                alert("Hubo un error al procesar tu pedido. Por favor, intenta nuevamente. Error: " + error.message);
            });
    };

    const handleOpenConfirm = () => {
        setOpenConfirm(true);
    }

    const handleCloseConfirm = () => {
        setOpenConfirm(false);
    }

    const handleOpenAddressSelect = () => {
        setSelectedAddress(true);
    }

    const handleCloseAddressSelect = () => {
        setSelectedAddress(false);
    }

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

                {itemsCarrito.length !== 0 && (
                    <div className={"vendedor-cart-container"}>
                        <VendedorCardPedido idVendedor={carrito[0].vendedor}/>
                    </div>
                )}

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

                <ModalConfirm open={openConfirm} navigateTo={`/pedidos/${pedidoId}`} handleClose={handleCloseConfirm} />
                <ModalCambiarDireccion open={selectedAddress} handleClose={handleCloseAddressSelect}/>
                {showAlert && (
                    <SuccessAlert
                        message="Producto eliminado del carrito correctamente"
                        onClose={() => setShowAlert(false)}
                        duration={3000}
                    />
                )}
                {errorCart && (
                    <ErrorAlert
                        message="Tu carrito está vacío. Agrega productos para realizar un pedido."
                        onClose={() => setErrorCart(false)}
                        duration={3000}
                    />
                )}


            </div>
        </div>
    );
};

export default Carrito;
