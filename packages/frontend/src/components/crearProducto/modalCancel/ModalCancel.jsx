import React from "react";
import "./ModalCancel.css";

const ModalCancel = ({ open, handleClose, handleConfirm }) => {
    if (!open) return null;

    return (
        <div className="modalcancel-backdrop">
            <div className="modalcancel-container">
                <div className="modalcancel-header">
                    <h3>¿Estás seguro que querés cancelar?</h3>
                    <p>Se perderán los cambios realizados en el formulario.</p>
                </div>

                <div className="modalcancel-actions">
                    <button className="modalcancel-btn-cancel" onClick={handleClose}>
                        No, volver
                    </button>
                    <button className="modalcancel-btn-confirm" onClick={handleConfirm}>
                        Sí, cancelar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalCancel;
