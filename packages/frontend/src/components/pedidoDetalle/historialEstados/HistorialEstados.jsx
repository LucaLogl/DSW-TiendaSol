import React from 'react';
import { FaCheck, FaBox, FaTruck, FaHome, FaTimes, FaClock } from 'react-icons/fa';
import './HistorialEstados.css';

const ESTADO_CONFIG = {
    'pendiente': { color: '#F59E0B', icon: FaClock, gradient: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)' },
    'confirmado': { color: '#10B981', icon: FaCheck, gradient: 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)' },
    'en_preparacion': { color: '#8B5CF6', icon: FaBox, gradient: 'linear-gradient(135deg, #DDD6FE 0%, #C4B5FD 100%)' },
    'enviado': { color: '#3B82F6', icon: FaTruck, gradient: 'linear-gradient(135deg, #BFDBFE 0%, #93C5FD 100%)' },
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

const HistorialPedido = ({ pedido, handleCancelar, handleCambiarEstado, idUser }) => {
    const getEstadoConfig = (nombreEstado) => {
        const key = normalize(nombreEstado);
        return ESTADO_CONFIG[key] || ESTADO_CONFIG['default'];
    };

    const esUltimoEstado = (index) => {
        return index === pedido.historialEstados.length - 1;
    };

    const mostrarBotonCancelar = () => {
        const estadoNorm = normalize(pedido.estado);
        return estadoNorm !== 'cancelado' && estadoNorm !== 'entregado';
    };

    const puedeModificarEstado = () => {
        const estadoNorm = normalize(pedido.estado);
        return estadoNorm !== 'cancelado' && estadoNorm !== 'entregado';
    };

    return (
        <div className="historial-pedido-card">
            <div className="historial-header">
                <h2 className="historial-titulo">Seguimiento</h2>
                <div className="historial-subtitle">Estado actual del pedido</div>
            </div>

            <div className="historial-timeline">
                {pedido.historialEstados.map((estado, index) => {
                    const config = getEstadoConfig(estado.estado);
                    const IconComponent = config.icon;
                    const esUltimo = esUltimoEstado(index);
                    const nombreDisplay = estadoDisplayName(estado.estado);

                    return (
                        <div
                            key={index}
                            className={`timeline-item ${esUltimo ? 'timeline-item-active' : ''}`}
                            style={{ '--delay': `${index * 0.1}s` }}
                        >
                            <div className="timeline-left">
                                <div
                                    className={`timeline-icon ${esUltimo ? 'timeline-icon-pulse' : ''}`}
                                    style={{
                                        background: esUltimo ? config.gradient : config.color,
                                        boxShadow: esUltimo ? `0 4px 20px ${config.color}40` : 'none'
                                    }}
                                >
                                    <IconComponent className="icon" />
                                </div>
                                {!esUltimo && (
                                    <div
                                        className="timeline-line"
                                        style={{ backgroundColor: config.color }}
                                    />
                                )}
                            </div>

                            <div className="timeline-content">
                                <h3 className="estado-nombre">{nombreDisplay}</h3>
                                <p className="estado-fecha">📅 {estado.fecha}</p>
                                {estado.motivo && (
                                    <p className="estado-motivo">💬 {estado.motivo}</p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="historial-botones">
                {idUser === pedido.vendedor && puedeModificarEstado() && (
                    <button className="btn-modificar" onClick={handleCambiarEstado}>
                        <span className="btn-icon-wrapper">
                            <FaCheck />
                        </span>
                        <span>Cambiar Estado</span>
                    </button>
                )}
                {mostrarBotonCancelar() && (
                    <button className="btn-cancelar" onClick={handleCancelar}>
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