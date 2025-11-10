import React from 'react';
import { FaCheck, FaBox, FaTruck, FaHome, FaTimes } from 'react-icons/fa';
import './HistorialEstados.css';

// Configuración de colores para cada estado
const ESTADO_CONFIG = {
    'pendiente': { color: '#FBBF24', icon: FaBox },
    'confirmado': { color: '#10B981', icon: FaCheck },
    'en_preparacion': { color: '#10B981', icon: FaBox },
    'enviado': { color: '#10B981', icon: FaTruck },
    'entregado': { color: '#6366F1', icon: FaHome },
    'cancelado': { color: '#EF4444', icon: FaTimes },
    'default': { color: '#9CA3AF', icon: FaCheck },
};

// Para mostrarlo mejor en front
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
        .normalize('NFD') //para pasar de letras con tilde a letras sin tilde
        .replace(/[\u0300-\u036f]/g, ''); // para sacar tildes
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

    const esEstadoActual = (index) => {
        return index === pedido.estado;
    };
    const mostrarBotonCancelar = () => {
        return normalize(pedido.estado) === 'cancelado' || normalize(pedido.estado) === 'confirmado';
    };

    return (
        <div className="historial-pedido-card">
            <h2 className="historial-titulo">Historial del Pedido</h2>

            <div className="historial-timeline">
                {pedido.historialEstados.map((estado, index) => {
                    const config = getEstadoConfig(estado.estado);
                    const IconComponent = config.icon;
                    const esActual = esEstadoActual(index);
                    const esUltimo = index === pedido.historialEstados.length - 1;
                    const nombreDisplay = estadoDisplayName(estado.estado);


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
                                <h3 className="estado-nombre">{nombreDisplay}</h3>
                                <p className="estado-fecha">{estado.fecha}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="historial-botones">
                {idUser === pedido.vendedor && (
                    <button className="btn-modificar" onClick={handleCambiarEstado} >
                        Modificar Estado
                    </button>
                )}
                {mostrarBotonCancelar && (
                    <button className="btn-cancelar" onClick={handleCancelar}>
                        <FaTimes className="btn-icon" />
                        Cancelar Pedido
                    </button>
                )}
            </div>
        </div>
    );
};

export default HistorialPedido;