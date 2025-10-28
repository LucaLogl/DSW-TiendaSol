import React, { useState, useEffect } from "react";
import "./PedidoDetalle.css";
import { useParams, useNavigate } from "react-router-dom";
import ItemPedido from "../../components/ItemPedido/ItemPedido";
import VendedorCardPedido from "../../components/VendedorCard/VendedorCardPedido";
import pedidosEjemplo from "../../mockData/Pedido.js";
import { FaMapMarkerAlt, FaTimes, FaCheck } from 'react-icons/fa';
import HistorialEstados from "../../components/historialEstados/HistorialEstados.jsx";
import ModalCancel from "../../modalCancel/ModalCancel.jsx";

const PedidoDetalle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [pedido, setPedido] = useState(null);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [motivoCancelacion, setMotivoCancelacion] = useState("");

    useEffect(() => {
        // Aquí llamarías a tu API para obtener el pedido
        // Por ahora usamos datos de ejemplo
        cargarPedido(id);
    }, [id]);

    const cargarPedido = (pedidoId) => {
        const pedido = pedidosEjemplo.find(pedido => pedido.id === pedidoId);
        setPedido(pedido);
    };

    const handleCancelar = () => {
        setShowCancelModal(true);
    };

    const confirmarCancelacion = () => {
        if (motivoCancelacion.trim() === "") {
            alert("Por favor ingresa un motivo de cancelación");
            return;
        }
        console.log("Pedido cancelado. Motivo:", motivoCancelacion);
        // Cambiar estado a cancelado
        setShowCancelModal(false);
        navigate("/mis-pedidos");
    };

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
            <div className="breadcrumb">
                <span onClick={() => navigate("/mis-pedidos")}>Mis Pedidos</span>
                <span> &gt; </span>
                <span className="breadcrumb-active">{pedido.id}</span>
            </div>

            <div className="pedido-content">
                {/* Columna Izquierda - Detalles del Pedido */}
                <div className="pedido-left">
                    <div className="pedido-header">
                        <h2>Pedido #{pedido.id}</h2>
                        <p className="pedido-info">
                            Realizado el {pedido.fechaCreacion} • {pedido.cantidadProductos} productos • {pedido.direccionEntrega.calle}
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
                        <VendedorCardPedido vendedor={pedido.vendedor} />

                        <div className="direccion-card">
                            <div className="direccion-header">
                                <h2>Dirección de Entrega</h2>
                            </div>
                            <FaMapMarkerAlt color="red" />
                            <span className="direccion-text">
                                {pedido.direccionEntrega.calle}, {pedido.direccionEntrega.ciudad}
                            </span>
                            <p className="direccion-text">
                                {pedido.direccionEntrega.provincia}, {pedido.direccionEntrega.codigoPostal}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Columna Derecha - Historial del Pedido */}
                <div className="pedido-right">
                    <div className="historial-card">
                            <HistorialEstados
                                pedido={pedido}
                                handleCancelar={handleCancelar}
                            />
                    </div>
                </div>
            </div>

            {/* Modal de Cancelación */}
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
        </div>
    );
};

export default PedidoDetalle;