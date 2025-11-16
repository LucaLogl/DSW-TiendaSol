import React from "react";
import "./ModalCancel.css";

const ModalCancel = ({ open, handleClose, handleConfirm }) => {
    if (!open) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal">
                <div className="modal-header">
                    <h3>¿Estás seguro que querés cancelar?</h3>
                    <p>Se perderán los cambios realizados en el formulario.</p>
                </div>

                <div className="modal-actions">
                    <button className="btn-cancel" onClick={handleClose}>
                        No, volver
                    </button>
                    <button className="btn-confirm" onClick={handleConfirm}>
                        Sí, cancelar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalCancel;