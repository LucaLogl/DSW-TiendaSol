import './ModalCambiarDireccion.css'
import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import {useState} from "react";
import InteractiveMap from "../../auth/mapaInteractivo/MapaInteractivo.jsx";
import CancelButton from "../../crearProducto/cancelButton/CancelButton.jsx";
import SubmitButton from "../../crearProducto/submitButton/SubmitButton.jsx";
import {cambiarDireccionUsuario} from "../../../services/UsersService.js";
import {useAuth} from "../../../contexts/AuthContext.jsx";
import SuccessAlert from "../../notificaciones/successAlert/SuccessAlert.jsx";

const ModalCambiarDireccion = ({open, handleClose}) => {

    const {user, login} = useAuth();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showAlert, setShowAlert] = useState(false);

    const validateForm = () => {
        if (!formData?.direccion?.calle?.trim() || !formData?.direccion?.altura) {
            setError("La dirección debe tener al menos calle y altura.");
            return false;
        }
        setError(null);
        return true;
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        setError(null);
        if (!validateForm()) return;
        setLoading(true);

        const newDireccion = {
            direccion: {
                calle: formData?.direccion?.calle,
                altura: Number(formData?.direccion?.altura),
                codigoPostal: formData?.direccion?.codigoPostal,
                ubicacion: {
                    ciudad: formData?.direccion?.ubicacion?.ciudad,
                    provincia: formData?.direccion?.ubicacion?.provincia,
                    pais: formData?.direccion?.ubicacion?.pais
                },
                descripcion: formData?.direccion?.descripcion,
            }
        };

        cambiarDireccionUsuario(user.id, newDireccion)
        .then((updatedUser) => {
            login(updatedUser);
            handleClose()
            setShowAlert(true);
        })
        .catch(() => setError("Error al cambiar la dirección de entrega"))
        .finally(() => setLoading(false));
    };

    const [formData, setFormData] = useState({
        direccion: {
            calle: "",
            altura: "",
            codigoPostal: "",
            descripcion: "",
            ubicacion: {
                ciudad: "",
                provincia: "",
                pais: ""
            }
        },
    });

    return (
        <React.Fragment>

            {showAlert && (
                <SuccessAlert
                    message="Dirección de entrega cambiada correctamente"
                    onClose={() => setShowAlert(false)}
                    duration={5000}
                />
            )}

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Cambiar la Dirección de Entrega</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Seleccione una nueva dirección de entrega para sus pedidos futuros. Ingrese su nueva dirección a continuación.
                    </DialogContentText>
                    <form onSubmit={handleSubmit}>
                        <InteractiveMap formData={formData} setFormData={setFormData} />
                        <DialogActions>
                            <CancelButton handle={handleClose} text={"Cancelar"} />
                            <SubmitButton text={"Cambiar Dirección de Entrega"} />
                        </DialogActions>
                    </form>
                </DialogContent>
            </Dialog>
        </React.Fragment>
    );
}

export default ModalCambiarDireccion;
