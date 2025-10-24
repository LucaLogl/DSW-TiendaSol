import React from 'react';
import { FaTimes, FaPlus } from 'react-icons/fa';
import './NotificationDetail.css'; // asegurate de tener estilos

export default function NotificationDetail({ notification, onClose }) {
    if (!notification) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="button-close" onClick={onClose}>
                    <FaTimes size={24} color='black' />
                </button>

                <div className="detalle-notificacion">
                    <h2 className="pedido">Pedido: {notification.idPedido}</h2>
                    <p className="mensaje">{notification.mensaje || ''}</p>
                    <p className="fecha">{notification.fechaAlta}</p>
                </div>

            </div>
        </div>
    );
}
