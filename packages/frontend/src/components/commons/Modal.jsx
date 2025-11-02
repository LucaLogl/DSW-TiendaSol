// src/components/common/Modal.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Modal.css"; // el CSS que te voy a pasar abajo

const Modal = ({ show, onClose, title, children }) => (
    <AnimatePresence>
        {show && (
            <motion.div
                className="modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose} // cerrar modal si clickeas fuera
            >
                <motion.div
                    className="modal-content"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.8 }}
                    onClick={(e) => e.stopPropagation()} // evitar cerrar al clickear dentro
                >
                    <h3>{title}</h3>
                    {children}
                    <button onClick={onClose} className="modal-close-btn">Cerrar</button>
                </motion.div>
            </motion.div>
        )}
    </AnimatePresence>
);

export default Modal;
