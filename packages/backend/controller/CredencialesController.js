import {Credencial} from "../domain/usuario/Credencial.js";
import {credencialesService} from "../services/services/CredencialesService.js";

export class CredencialesController {
    constructor() {
    }

    obtenerUsuarioPorDimensiones = (req, res, next) => {
        const {email, password} = req.query;

        credencialesService.obtenerUsuarioPorDimensiones(email, password)
            .then(usuarioCredentials => res.status(200).json(usuarioCredentials))
            .catch(error => next(error));
    }

}