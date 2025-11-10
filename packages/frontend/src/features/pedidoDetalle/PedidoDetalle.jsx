import React, { useState, useEffect } from "react";
import "./PedidoDetalle.css";
import { useParams, useNavigate } from "react-router-dom";
import ItemPedido from "../../components/pedidoDetalle/itemPedido/ItemPedido";
import VendedorCardPedido from "../../components/pedidoDetalle/vendedorCardPedido/VendedorCardPedido";
import HistorialEstados from "../../components/pedidoDetalle/historialEstados/HistorialEstados.jsx";
import ModalCancel from "../../components/commons/modalCancel/ModalCancel.jsx";
import DireccionEntregaCard from "../../components/commons/direccionEntregaCard/DireccionEntregaCard";
import {obtenerPedidoPorID} from "../../services/PedidosService.js";
import { useAuth } from "../../contexts/AuthContext.jsx";
import ModalCambioEstado from "../../components/commons/modalCambioEstado/ModalCambioEstado.jsx";


const PedidoDetalle = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [pedido, setPedido] = useState(null);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [motivoCancelacion, setMotivoCancelacion] = useState("");
    const [showCambioEstadoModal, setShowCambioEstadoModal] = useState(false);
    const [motivoCambio, setMotivoCambio] = useState("");


    useEffect(() => {

        obtenerPedidoPorID(id)
            .then((data) => {
                //console.log(data);
                setPedido(data);
            })
            .catch((error) => {
                console.error("Error al obtener el pedido:", error);
            });
    }, [id]);

    const handleCancelar = () => {
        setShowCancelModal(true);
    };
    const handleModificarEstado = () => {
        setShowCambioEstadoModal(true);
    };

    const confirmarCancelacion = () => {
        if (motivoCancelacion.trim() === "") {
            alert("Por favor ingresa un motivo de cancelación");
            return;
        }
        // Cambiar estado a cancelado
        setShowCancelModal(false);
        navigate(`/historialPedidos/${user.id}`);
    };

    const confirmarCambioEstado = () => {
        if (motivoCambio.trim() === "") {
            alert("Por favor ingresa un motivo para el cambio de estado");
            return;
        }
        // Cambiar estado del pedido
        setShowCambioEstadoModal(false);
        navigate(`/historialPedidos/${user.id}`);
    }


    const cerrarModal = () => {
        setShowCancelModal(false);
        setMotivoCancelacion("");
    };

    const calcularSubtotal = () => {
        if (!pedido) return 0;
        return pedido.items.reduce((sum, item) => sum + (item.cantidad * item.precioUnitario), 0);
    };

    if (!pedido) {
        return <div className="loading">Cargando pedido...</div>;
    }

    return (
        <div className="pedido-detalle-container">

            <div className="pedido-content">
                {/* Columna Izquierda - Detalles del Pedido */}
                <div className="pedido-left">
                    <div className="pedido-header">
                        <h2>Pedido #{pedido.id}</h2>
                        <p className="pedido-info">
                            Realizado el {pedido.fechaCreacion} • {pedido.items.length} productos • {pedido.direccionEntrega}
                        </p>
                    </div>

                    {/* Items del Pedido */}
                    <div className="pedido-items">
                        {pedido.items.map((item, index) => (
                            <ItemPedido key={index} item={item} moneda={pedido.moneda} />
                        ))}
                    </div>

                    {/* Resumen de Costos */}
                    <div className="pedido-resumen">

                        <div className="resumen-row total">
                            <span>Total:</span>
                            <span className="total-amount">${pedido.total}</span>
                        </div>
                    </div>

                    {/* Vendedor y Dirección */}
                    <div className="pedido-footer-cards">
                        <VendedorCardPedido idVendedor={pedido.vendedor} />

                        <DireccionEntregaCard direccion={pedido.direccionEntrega} ubicacion={pedido.ubicacionEntrega} />

                    </div>
                </div>

                <div className="pedido-right">
                    <div className="historial-card">
                            <HistorialEstados
                                pedido={pedido}
                                handleCancelar={handleCancelar}
                                handleCambiarEstado={handleModificarEstado}
                                idUser={user.id}
                            />
                    </div>
                </div>
            </div>

            {showCancelModal && (
                <ModalCancel
                    isOpen={showCancelModal}
                    onClose={cerrarModal}
                    title="Cancelar Pedido"
                    onConfirm={confirmarCancelacion}
                    confirmLabel="Confirmar"
                    cancelLabel="Cerrar"
                >
                    <textarea
                        placeholder="Motivo"
                        value={motivoCancelacion}
                        onChange={(e) => setMotivoCancelacion(e.target.value)}
                        rows={6}
                    />
                </ModalCancel>
            )}

            {showCambioEstadoModal && (
            <ModalCambioEstado
                isOpen={showCambioEstadoModal}
                onClose={() => {
                    setShowCambioEstadoModal(false);
                    setMotivoCambio("");
                }}
                estadoActual={pedido.estado}
                onConfirm={confirmarCambioEstado}
            >
                <textarea
                    placeholder="Motivo"
                    value={motivoCambio}
                    onChange={(e) => setMotivoCambio(e.target.value)}
                    rows={6}
                />
            "
            </ModalCambioEstado>
            )}
        </div>
    );
};

export default PedidoDetalle;