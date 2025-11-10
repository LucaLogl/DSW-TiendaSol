import React from 'react';
import { FaTimes, FaCheck } from 'react-icons/fa';
import './ModalCancel.css';

const ModalCancel = ({
                   isOpen,
                   onClose,
                   title,
                   children,
                   onConfirm,
                   confirmLabel = 'Confirmar',
                   cancelLabel = 'Cerrar',
                   showConfirm = true,
                   showCancel = true,
               }) => {
    if (!isOpen) return null;

    return (
        <div
            className="modal-overlay"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={title || 'Modal'}
        >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button
                    className="modal-close"
                    onClick={onClose}
                    type="button"
                    aria-label={cancelLabel}
                >
                    <FaTimes />
                </button>

                {title && <h3 className="modal-title">{title}</h3>}

                <div className="modal-body">{children}</div>

                <div className="modal-actions">
                    {showCancel && (
                        <button className="btn-cancel" onClick={onClose} type="button">
                            <FaTimes style={{ marginRight: 8 }} />
                            {cancelLabel}
                        </button>
                    )}
                    {showConfirm && (
                        <button className="btn-confirm" onClick={onConfirm} type="button">
                            <FaCheck style={{ marginRight: 8 }} />
                            {confirmLabel}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModalCancel;