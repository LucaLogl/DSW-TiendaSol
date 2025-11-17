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
            className="cancelmodal-overlay"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={title || 'Modal'}
        >
            <div
                className="cancelmodal-content"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="cancelmodal-close"
                    onClick={onClose}
                    type="button"
                    aria-label={cancelLabel}
                >
                    <FaTimes />
                </button>

                {title && <h3 className="cancelmodal-title">{title}</h3>}

                <div className="cancelmodal-body">{children}</div>

                <div className="cancelmodal-actions">
                    {showCancel && (
                        <button
                            className="cancelmodal-btn-cancel"
                            onClick={onClose}
                            type="button"
                        >
                            <FaTimes style={{ marginRight: 8 }} />
                            {cancelLabel}
                        </button>
                    )}

                    {showConfirm && (
                        <button
                            className="cancelmodal-btn-confirm"
                            onClick={onConfirm}
                            type="button"
                        >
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
