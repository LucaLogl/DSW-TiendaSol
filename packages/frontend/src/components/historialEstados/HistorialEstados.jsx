import React from 'react';
import { FaCheck, FaBox, FaTruck, FaHome, FaTimes } from 'react-icons/fa';
import './HistorialEstados.css';

// Configuración de colores para cada estado
const ESTADO_CONFIG = {
    'Pedido confirmado': { color: '#10B981', icon: FaCheck },
    'En preparacion': { color: '#10B981', icon: FaBox },
    'Enviado': { color: '#10B981', icon: FaTruck },
    'En transito': { color: '#10B981', icon: FaTruck },
    'Entregado': { color: '#6366F1', icon: FaHome },
    'Cancelado': { color: '#EF4444', icon: FaTimes },
};

const HistorialPedido = ({ pedido, handleCancelar, mostrarBotonCancelar = true }) => {
    const getEstadoConfig = (nombreEstado) => {
        return ESTADO_CONFIG[nombreEstado] || { color: '#9CA3AF', icon: FaCheck };
    };

    const esEstadoActual = (index) => {
        return index === pedido.historialEstados.length - 1;
    };

    return (
        <div className="historial-pedido-card">
            <h2 className="historial-titulo">Historial del Pedido</h2>

            <div className="historial-timeline">
                {pedido.historialEstados.map((estado, index) => {
                    const config = getEstadoConfig(estado.nombre);
                    const IconComponent = config.icon;
                    const esActual = esEstadoActual(index);
                    const esUltimo = index === pedido.historialEstados.length - 1;

                    return (
                        <div key={index} className="timeline-item">
                            <div className="timeline-left">
                                <div
                                    className={`timeline-icon ${esActual ? 'actual' : 'completado'}`}
                                    style={{ backgroundColor: config.color }}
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
                                <h3 className="estado-nombre">{estado.nombre}</h3>
                                <p className="estado-fecha">{estado.fecha}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {mostrarBotonCancelar && (
                <button className="btn-cancelar" onClick={handleCancelar}>
                    <FaTimes className="btn-icon" />
                    CANCELAR
                </button>
            )}
        </div>
    );
};

export default HistorialPedido;