import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import "./ModalConfirm.css";
import { useNavigate } from "react-router-dom";

const ModalConfirm = ({ open, handleClose, context, navigateTo, extraInfo }) => {
    const navigate = useNavigate();

    // Diccionario de mensajes según el contexto
    const mensajes = {
        pedido: {
            titulo: "¡Pedido realizado con éxito!",
            descripcion: "Tu pedido ha sido registrado correctamente y está siendo procesado.",
            boton: "Ir al pedido",
        },
        producto: {
            titulo: "¡Producto creado con éxito!",
            descripcion: "El producto ha sido guardado correctamente y ya está visible en tu tienda.",
            boton: "Ver producto",
        },
    };

    // Si no se pasa context, usa "pedido" por defecto
    const { titulo, descripcion, boton } = mensajes[context] || mensajes.pedido;

    const handleRedirect = () => {
        handleClose();
        navigate(navigateTo, { replace: true });
    };

    return (
        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-confirmacion-titulo"
            aria-describedby="modal-confirmacion-descripcion"
        >
            <Box className="box-confirmar-pedido">
                <Typography
                    id="modal-confirmacion-titulo"
                    variant="h6"
                    component="h2"
                >
                    {titulo}
                </Typography>

                <Typography
                    id="modal-confirmacion-descripcion"
                    sx={{ mt: 1 }}
                >
                    {descripcion}
                </Typography>

                {extraInfo && (
                    <Typography className="extra-info">
                        {extraInfo}
                    </Typography>
                )}

                <div className="modal-buttons">
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleRedirect}
                    >
                        {boton}
                    </Button>
                    <Button
                        variant="outlined"
                        color="secondary"
                        onClick={handleClose}
                    >
                        Cerrar
                    </Button>
                </div>
            </Box>
        </Modal>
    );
};

export default ModalConfirm;