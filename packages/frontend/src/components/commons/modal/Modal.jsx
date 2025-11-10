import ReactDOM from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Modal.css";

const Modal = ({ show, onClose, title, children }) => {
    return ReactDOM.createPortal(
        <AnimatePresence>
            {show && (
                <motion.div
                    className="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="modal-content"
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.8 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3>{title}</h3>
                        {children}
                        <button onClick={onClose} className="modal-close-btn">Cerrar</button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body // 👈 esto saca el modal fuera de cualquier stacking context
    );
};

export default Modal;
