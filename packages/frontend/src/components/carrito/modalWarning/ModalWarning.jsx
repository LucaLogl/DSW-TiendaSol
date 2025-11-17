import './ModalWarning.css'
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import React from "react";

const ModalWarning = ({ open, handleClose, handleResolve }) => {
    const navigate = useNavigate();

    return (
        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-warning-titulo"
            aria-describedby="modal-warning-descripcion"
        >
            <Box className="box-warning-cart">
                <Typography
                    id="modal-warning-titulo"
                    variant="h6"
                    component="h2"
                >
                    Producto de vendedor diferente
                </Typography>

                <Typography
                    id="modal-warning-descripcion"
                    sx={{ mt: 1 }}
                >
                    El producto que intentas agregar es de otro vendedor.
                </Typography>

                <div className="warning-highlight">
                    <strong>Importante:</strong>
                    Tu carrito actual será vaciado para agregar este nuevo producto.
                </div>

                <div className="warning-cart-buttons">
                    <Button
                        variant="contained"
                        color="warning"
                        onClick={handleResolve}
                    >
                        Vaciar y agregar
                    </Button>
                    <Button
                        variant="outlined"
                        color="warning"
                        onClick={handleClose}
                    >
                        Cancelar
                    </Button>
                </div>
            </Box>
        </Modal>
    );
};

export default ModalWarning;