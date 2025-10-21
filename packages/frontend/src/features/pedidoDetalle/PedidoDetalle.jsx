import React, { useState, useEffect } from "react";
import "./PedidoDetalle.css";
import { useParams, useNavigate } from "react-router-dom";
import ItemPedido from "../../components/ItemPedido/ItemPedido";
import VendedorCardPedido from "../../components/VendedorCard/VendedorCardPedido";
import pedidosEjemplo from "../../mockData/Pedido.js";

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
        // Aquí llamarías a tu API para cancelar el pedido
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

    const calcularEnvio = () => {
        return 50; // Valor fijo o calculado
    };

    const getEstadoIcon = (estado) => {
        const estadosCompletados = ["confirmado", "en preparación", "enviado", "entregado"];
        const indexActual = pedido.historialEstados.findIndex(h => h.estado === estado);
        const indexUltimo = pedido.historialEstados.length - 1;

        if (indexActual <= indexUltimo) {
            return "✓";
        }
        return "";
    };

    const getEstadoColor = (estado) => {
        const estadosCompletados = ["confirmado", "en preparación", "enviado"];
        const indexActual = pedido.historialEstados.findIndex(h => h.estado === estado);
        const indexUltimo = pedido.historialEstados.length - 1;

        if (estado === "entregado" && indexActual === indexUltimo) {
            return "estado-actual";
        }
        if (indexActual <= indexUltimo) {
            return "estado-completado";
        }
        return "";
    };

    if (!pedido) {
        return <div className="loading">Cargando pedido...</div>;
    }

    return (
        <div className="pedido-detalle-container">
            <div className="breadcrumb">
                <span onClick={() => navigate("/mis-pedidos")}>Mis Pedidos</span>
                <span> &gt; </span>
                <span className="breadcrumb-active">#codigo</span>
            </div>

            <div className="pedido-content">
                {/* Columna Izquierda - Detalles del Pedido */}
                <div className="pedido-left">
                    <div className="pedido-header">
                        <h2>Pedido #{pedido.numero}</h2>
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
                        <div className="resumen-row">
                            <span>Subtotal:</span>
                            <span>${calcularSubtotal()}</span>
                        </div>
                        <div className="resumen-row">
                            <span>Envío:</span>
                            <span>${calcularEnvio()}</span>
                        </div>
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
                                <span className="direccion-icon">📍</span>
                                <h3>Dirección de Entrega</h3>
                            </div>
                            <p className="direccion-text">
                                📍 {pedido.direccionEntrega.calle}, {pedido.direccionEntrega.ciudad}
                            </p>
                            <p className="direccion-text">
                                {pedido.direccionEntrega.provincia}, {pedido.direccionEntrega.codigoPostal}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Columna Derecha - Historial del Pedido */}
                <div className="pedido-right">
                    <div className="historial-card">
                        <h3>Historial del Pedido</h3>
                        <div className="historial-timeline">
                            {pedido.historialEstados.map((hist, index) => (
                                <div key={index} className={`timeline-item ${getEstadoColor(hist.estado)}`}>
                                    <div className="timeline-icon">
                                        {getEstadoIcon(hist.estado)}
                                    </div>
                                    <div className="timeline-content">
                                        <p className="timeline-estado">
                                            {hist.estado === "confirmado" && "Pedido confirmado"}
                                            {hist.estado === "en preparación" && "En preparación"}
                                            {hist.estado === "enviado" && "Enviado"}
                                            {hist.estado === "entregado" && "Entregado"}
                                        </p>
                                        <p className="timeline-fecha">{hist.fecha}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="btn-cancelar" onClick={handleCancelar}>
                            ✕ CANCELAR
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal de Cancelación */}
            {showCancelModal && (
                <div className="modal-overlay" onClick={cerrarModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={cerrarModal}>
                            ✕
                        </button>
                        <h3>Cancelar Pedido</h3>
                        <textarea
                            placeholder="Motivo"
                            value={motivoCancelacion}
                            onChange={(e) => setMotivoCancelacion(e.target.value)}
                            rows="6"
                        />
                        <button className="btn-confirmar" onClick={confirmarCancelacion}>
                            Confirmar ✓
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PedidoDetalle;