import React from 'react';
import { FaCheck, FaBox, FaTruck, FaHome, FaTimes, FaClock } from 'react-icons/fa';
import './HistorialEstados.css';

const ESTADO_CONFIG = {
    'pendiente': { color: '#F59E0B', icon: FaClock, gradient: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)' },
    'confirmado': { color: '#10B981', icon: FaCheck, gradient: 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)' },
    'en_preparacion': { color: '#3a91f3', icon: FaBox, gradient: 'linear-gradient(135deg, #bfdbfe 0%, #93c5fd 100%)' },
    'enviado': { color: '#8B5CF6', icon: FaTruck, gradient: 'linear-gradient(135deg, #DDD6FE 0%, #C4B5FD 100%)' },
    'entregado': { color: '#6366F1', icon: FaHome, gradient: 'linear-gradient(135deg, #C7D2FE 0%, #A5B4FC 100%)' },
    'cancelado': { color: '#EF4444', icon: FaTimes, gradient: 'linear-gradient(135deg, #FECACA 0%, #FCA5A5 100%)' },
    'default': { color: '#9CA3AF', icon: FaCheck, gradient: 'linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%)' },
};

const estadoMap = {
    'pendiente': 'Pendiente',
    'confirmado': 'Confirmado',
    'en_preparacion': 'En Preparación',
    'enviado': 'Enviado',
    'entregado': 'Entregado',
    'cancelado': 'Cancelado'
};

const normalize = (str) => {
    if (!str) return '';
    return String(str)
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
};

const estadoDisplayName = (nombreEstado) => {
    const key = normalize(nombreEstado);
    return estadoMap[key] || nombreEstado;
}

const estadoMensajes = {
    'pendiente': "Tu pedido fue recibido y está esperando confirmación.",
    'confirmado': "El vendedor confirmó tu pedido y comenzará a prepararlo.",
    'en_preparacion': "Estamos preparando tu pedido para que esté listo cuanto antes.",
    'enviado': "Tu pedido salió a entrega y está en camino hacia tu domicilio.",
    'entregado': "El pedido fue entregado exitosamente.",
    'cancelado': "El pedido fue cancelado."
};

const getMensajeEstado = (nombreEstado) => {
    const key = normalize(nombreEstado);
    return estadoMensajes[key] || "";
};

const HistorialPedido = ({ pedido, handleCancelar, handleCambiarEstado, idUser }) => {

    const getEstadoConfig = (nombreEstado) => {
        const key = normalize(nombreEstado);
        return ESTADO_CONFIG[key] || ESTADO_CONFIG['default'];
    };

    const esUltimoEstado = (index) => index === pedido.historialEstados.length - 1;

    const mostrarBotonCancelar = () => {
        const estadoNorm = normalize(pedido.estado);
        return estadoNorm !== 'cancelado' && estadoNorm !== 'entregado';
    };

    const puedeModificarEstado = () => {
        const estadoNorm = normalize(pedido.estado);
        return estadoNorm !== 'cancelado' && estadoNorm !== 'entregado';
    };

    return (
        <div className="historial-card-nuevo">
            <div className="historial-header-nuevo">
                <h3 className="card-title">Seguimiento del Pedido</h3>
                <div className="historial-subtitle">Historial de estados</div>
            </div>

            <div className="historial-timeline-nuevo">
                {pedido.historialEstados.map((estado, index) => {
                    const config = getEstadoConfig(estado.estado);
                    const IconComponent = config.icon;
                    const esUltimo = esUltimoEstado(index);
                    const nombreDisplay = estadoDisplayName(estado.estado);
                    const mensaje = getMensajeEstado(estado.estado);

                    return (
                        <div
                            key={index}
                            className={`timeline-item-nuevo ${esUltimo ? 'timeline-item-active' : ''}`}
                            style={{ '--delay': `${index * 0.1}s` }}
                        >
                            <div className="timeline-left-nuevo">
                                <div
                                    className={`timeline-icon-nuevo ${esUltimo ? 'timeline-icon-pulse' : ''}`}
                                    style={{
                                        background: esUltimo ? config.gradient : config.color,
                                        boxShadow: esUltimo
                                            ? `0 4px 20px ${config.color}40`
                                            : `0 2px 8px ${config.color}30`
                                    }}
                                >
                                    <IconComponent className="icon" />
                                </div>

                                {index < pedido.historialEstados.length - 1 && (
                                    <div
                                        className="timeline-line-nuevo"
                                        style={{ backgroundColor: config.color }}
                                    />
                                )}
                            </div>

                            <div className="timeline-content-nuevo">
                                <h4 className="estado-nombre-nuevo">{nombreDisplay}</h4>
                                <p className="estado-fecha-nuevo">📅 {estado.fecha}</p>

                                {mensaje && (
                                    <p className="estado-motivo-nuevo">💬 {mensaje}</p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="historial-botones-nuevo">
                {idUser === pedido.vendedor && puedeModificarEstado() && (
                    <button className="btn-modificar-nuevo" onClick={handleCambiarEstado}>
                        <span className="btn-icon-wrapper">
                            <FaCheck />
                        </span>
                        <span>Cambiar Estado</span>
                    </button>
                )}

                {mostrarBotonCancelar() && (
                    <button className="btn-cancelar-nuevo" onClick={handleCancelar}>
                        <span className="btn-icon-wrapper">
                            <FaTimes />
                        </span>
                        <span>Cancelar Pedido</span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default HistorialPedido;