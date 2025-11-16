import React from 'react';
import { FaTimes, FaBell } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './NotificationDetail.css';

export default function NotificationDetail({ notification, onClose }) {
    const navigate = useNavigate();

    if (!notification) return null;

    const handleVerPedido = () => {
        navigate(`/pedidos/${notification.idPedido}`);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="button-close" onClick={onClose}>
                    <FaTimes size={18} />
                </button>

                <div className="modal-header">
                    <div className="modal-icon-wrapper">
                        <FaBell size={24} />
                    </div>
                    <div className="modal-header-text">
                        <h2 className="pedido">Pedido #{notification.idPedido}</h2>
                        <p className="fecha-header">{notification.fechaAlta}</p>
                    </div>
                </div>

                <div className="modal-body">
                    <p className="mensaje">{notification.mensaje || ''}</p>
                </div>

                <div className="modal-footer">
                    <button className="btn-secondary" onClick={onClose}>
                        Cerrar
                    </button>
                    <button className="btn-primary" onClick={handleVerPedido}>
                        Ver pedido
                    </button>
                </div>
            </div>
        </div>
    );
}
