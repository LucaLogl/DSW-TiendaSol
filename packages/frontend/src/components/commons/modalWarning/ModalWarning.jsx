import './ModalWarning.css'
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import React from "react";

const ModalWarning=({ open, handleClose, handleResolve })=>{
    const navigate = useNavigate();

    return(
        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-confirmacion-titulo"
            aria-describedby="modal-confirmacion-descripcion"
        >
            <Box className="box-warning-cart">
                <Typography id="modal-confirmacion-titulo" variant="h6" component="h2">
                    Atención: Esta agregando un producto de un vendedor diferente
                </Typography>
                <Typography id="modal-confirmacion-descripcion" sx={{ mt: 2 }}>
                    ¿Desea agregar el nuevo producto y vaciar el carrito actual?
                </Typography>

                <div className="warning-cart-buttons">
                    <Button variant="contained" color="primary" onClick={handleResolve}>
                        Agregar este producto
                    </Button>
                    <Button variant="outlined" color="secondary" onClick={handleClose}>
                        Cancelar
                    </Button>
                </div>
            </Box>
        </Modal>
    );


};

export default ModalWarning;