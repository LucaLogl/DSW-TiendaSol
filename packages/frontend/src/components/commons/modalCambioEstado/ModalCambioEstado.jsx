import React, { useState } from 'react';
import './ModalCambioEstado.css';
import {FaCheck, FaTimes} from "react-icons/fa";

const ModalCambioEstado = ({
                               isOpen,
                               onClose,
                               children,
                               estadoActual,
                               onConfirm
                           }) => {
    const [motivo, setMotivo] = useState('');
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const mapProximoEstado = {
        'pendiente': 'Confirmado',
        'confirmado': 'En Preparación',
        'en_preparacion': 'Enviado',
        'enviado': 'Entregado'
    };

    const proximoEstado = mapProximoEstado[estadoActual?.toLowerCase()];

    if (!proximoEstado) {
        return null; // No hay siguiente estado
    }

    /*
    const handleConfirm = async () => {
        if (!motivo.trim()) {
            alert('Por favor ingresa un motivo');
            return;
        }

        setLoading(true);
        try {
            await onConfirm(motivo);
            setMotivo('');
            onClose();
        } catch (error) {
            console.error('Error al cambiar estado:', error);
            alert('Error al cambiar el estado del pedido');
        } finally {
            setLoading(false);
        }
    };*/

    /*const handleClose = () => {
        setMotivo('');
        onClose();
    };*/

    return (
        <div className="modal-overlay-cambio-estado" onClick={onClose}>
            <div className="modal-content-cambio-estado" onClick={(e) => e.stopPropagation()}>
                <button
                    className="modal-close-cambio-estado"
                    onClick={onClose}
                    type="button"
                    aria-label="Cerrar"
                >
                    ✕
                </button>

                <h3 className="modal-title-cambio-estado">
                    Cambiar Estado a "{proximoEstado}"
                </h3>

                <div className="modal-body-cambio-estado">
                    {children}
                </div>

                <div className="modal-actions-cambio-estado">
                    <button
                        className="btn-cancel-cambio-estado"
                        onClick={onClose}
                        type="button"
                        disabled={loading}
                    >
                        <FaTimes style={{ marginRight: 8 }} />
                        Cerrar
                    </button>
                    <button
                        className="btn-confirm-cambio-estado"
                        onClick={onConfirm}
                        type="button"
                        disabled={loading}
                    >
                        <FaCheck style={{ marginRight: 8 }} />
                        {loading ? 'Confirmando...' : 'Confirmar'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalCambioEstado;