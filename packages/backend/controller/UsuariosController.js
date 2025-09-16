import {Validator} from "../validation/Validator.js";
import {Mapper} from "./Mapper.js";
import {UsuariosService} from "../services/services/UsuariosService.js";
import {usuarioSchema} from "./Schemas.js";

export class UsuariosController{
     constructor() {
         this.mapper = new Mapper();
         this.validator = new Validator();
         this.usuariosService = new UsuariosService();
     }

    crearUsuario = (req, res, next) => {
        try {
            const body = req.body;
            const data = this.mapper.schemaOf(body, usuarioSchema);

            //this.validator.checkBodyCrearUsuario(data, tipo); // Verificar unico username por rol?
            const usuario = this.usuariosService.crearUsuario(data);

            res.status(201).json(usuario);

        }
        catch (error) {
            next(error);
        }
    }
}