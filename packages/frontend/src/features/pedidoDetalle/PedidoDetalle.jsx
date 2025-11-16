import React, { useState, useEffect } from "react";
import "./PedidoDetalle.css";
import {useParams, useNavigate, Link} from "react-router-dom";
import ItemPedido from "../../components/pedidoDetalle/itemPedido/ItemPedido";
import VendedorCardPedido from "../../components/pedidoDetalle/vendedorCardPedido/VendedorCardPedido";
import HistorialEstados from "../../components/pedidoDetalle/historialEstados/HistorialEstados.jsx";
import ModalCancel from "../../components/commons/modalCancel/ModalCancel.jsx";
import DireccionEntregaCard from "../../components/commons/direccionEntregaCard/DireccionEntregaCard";
import { obtenerPedidoPorID, cambiarEstadoPedido } from "../../services/PedidosService.js";
import { useAuth } from "../../contexts/AuthContext.jsx";
import ModalCambioEstado from "../../components/commons/modalCambioEstado/ModalCambioEstado.jsx";
import Loader from "../../components/commons/Loader/Loader.jsx";
import SuccessAlert from "../../components/notificaciones/successAlert/SuccessAlert.jsx";


const PedidoDetalle = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [pedido, setPedido] = useState(null);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [showAlertChange, setShowAlertChange] = useState(false);
    const [motivoCancelacion, setMotivoCancelacion] = useState("");
    const [showCambioEstadoModal, setShowCambioEstadoModal] = useState(false);
    const [motivoCambio, setMotivoCambio] = useState("");
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        obtenerPedidoPorID(id)
            .then((data) => {
                setPedido(data);
                setTimeout(() => setIsVisible(true), 100);
            })
            .catch((error) => console.error("Error al obtener el pedido:", error));
    }, [id]);

    const handleCancelar = () => setShowCancelModal(true);
    const handleModificarEstado = () => setShowCambioEstadoModal(true);

    const estadoSiguiente = {
        PENDIENTE: "CONFIRMADO",
        CONFIRMADO: "EN_PREPARACION",
        EN_PREPARACION: "ENVIADO",
        ENVIADO: "ENTREGADO",
    };

    const actualizarEstadoPedido = (nuevoEstado, motivo, onCloseModal) => {
        if (motivo.trim() === "") {
            alert("Por favor ingresa un motivo");
            return;
        }
        const data = {
            idUsuario: user.id,
            motivo: motivo,
            nuevoEstado: nuevoEstado,
        }
        cambiarEstadoPedido(pedido.id, data)
            .then(() => {
                setPedido((prev) => ({ ...prev, estado: nuevoEstado }));
                onCloseModal();
                setShowAlertChange(true);
            })
            .catch((error) => {
                console.error("Error al actualizar el estado del pedido:", error);
                alert("No se pudo actualizar el estado. Intenta nuevamente.");
            });
    };

    const confirmarCancelacion = () => {
        actualizarEstadoPedido("CANCELADO", motivoCancelacion, () => {
            setShowCancelModal(false);
            setMotivoCancelacion("");
        });
    };

    const confirmarCambioEstado = () => {
        const siguienteEstado = estadoSiguiente[pedido.estado];
        if (!siguienteEstado) {
            alert("No se puede cambiar el estado desde este estado actual");
            return;
        }
        actualizarEstadoPedido(siguienteEstado, motivoCambio, () => {
            setShowCambioEstadoModal(false);
            setMotivoCambio("");
        });
    };

    const cerrarModal = () => {
        setShowCancelModal(false);
        setMotivoCancelacion("");
    };

    if (!pedido) {
        return (
            <div className="loading-container center-loader">
                <Loader message="Cargando pedido..." />
            </div>
        );
    }

    return (
        <div className="pedido-detalle-container">
            {showAlertChange && (
                <div className="alert-change-state slide-down">
                    <SuccessAlert
                        message={`Pedido actualizado a estado: ${pedido.estado}`}
                        onClose={() => setShowAlertChange(false)}
                        duration={5000}
                    >
                        Ver
                        <Link to={`/historialPedidos/${user.id}`}> mis Pedidos</Link>
                    </SuccessAlert>
                </div>
            )}

            <div className={`pedido-content ${isVisible ? 'fade-in-visible' : ''}`}>
                <div className="pedido-left">
                    <div className="pedido-header">
                        <div className="pedido-header-badge">
                            <span className="pedido-numero">Pedido #{pedido.idRelativo}</span>
                            <span className={`pedido-estado-badge estado-${pedido.estado.toLowerCase()}`}>
                                {pedido.estado}
                            </span>
                        </div>
                        <p className="pedido-info">
                            📅 {pedido.fechaCreacion} • 📦 {pedido.items.length} productos
                        </p>
                    </div>

                    <div className="pedido-items">
                        <h3 className="section-title">Productos</h3>
                        {pedido.items.map((item, index) => (
                            <ItemPedido key={index} item={item} moneda={pedido.moneda} index={index} />
                        ))}
                    </div>

                    <div className="pedido-resumen">
                        <div className="resumen-row total">
                            <span>Total del pedido</span>
                            <span className="total-amount">${pedido.total}</span>
                        </div>
                    </div>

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
                        placeholder="Explica el motivo de la cancelación..."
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
                        placeholder="Describe los detalles del cambio de estado..."
                        value={motivoCambio}
                        onChange={(e) => setMotivoCambio(e.target.value)}
                        rows={6}
                    />
                </ModalCambioEstado>
            )}
        </div>
    );
};

export default PedidoDetalle;