import {Validator} from "../validation/Validator.js";
import {Mapper} from "./Mapper.js";
import {UsuariosService} from "../services/services/UsuariosService.js";
import {cambioEstadoPedidoSchema, usuarioSchema} from "./Schemas.js";
import {PedidoDTO} from "../presentation/PedidoDTO.js";

export class UsuariosController{
     constructor() {
         this.mapper = new Mapper();
         this.validator = new Validator();
         this.usuariosService = new UsuariosService();
     }

    crearUsuario = (req, res, next) => {
        const body = req.body;
        const data = this.mapper.schemaOf(body, usuarioSchema);

        //this.validator.checkBodyCrearUsuario(data, tipo); // Verificar unico username por rol?
        this.usuariosService.crearUsuario(data)
            .then(usuario => {
                res.status(201).json(usuario);
            })
            .catch(error => {
                next(error);
            });
    }

    getPedidosDeUsuario = (req, res, next) => {

         const idUsuario = Number(req.params.id);

         this.validator.checkObtenerPedidosUsuario(idUsuario)
             .then(() => {
             return this.usuariosService.obtenerPedidosDeUsuario(idUsuario);
             })
             .then(pedidosUsuario => {
                 const pedidosDTO = pedidosUsuario.map(pedido => new PedidoDTO(pedido));
                 res.status(200).json(pedidosDTO);
             })
             .catch(error => {
                 next(error);
             });

    }
}