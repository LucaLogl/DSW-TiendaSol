import {Validator} from "../validation/Validator.js";
import {Mapper} from "./Mapper.js";
import {UsuariosService} from "../services/services/UsuariosService.js";
import {cambioEstadoPedidoSchema, usuarioSchema} from "./Schemas.js";
import {PedidoDTO} from "../presentation/PedidoDTO.js";
import {NotificacionDTO} from "../presentation/NotificacionDTO.js";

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

         const idUsuario = req.params.id;

         this.validator.checkObtenerPedidosUsuario(idUsuario)
             .then(() => {
             return this.usuariosService.obtenerPedidosDeUsuario(idUsuario);
             })
             .then(pedidosUsuario => res.status(200).json(pedidosUsuario))
             .catch(error => {
                 next(error);
             });

    }

    /*obtenerNoLeidasDeUsuario = (req, res, next) => {
        const idUsuario = req.params.idUsuario;

        this.validator.checkObtenerNotiUsuario(idUsuario)
            .then(() => this.usuariosService.obtenerNotisUsuario(idUsuario, false))
            .then(notificaciones => res.status(200).json(notificaciones))
            .catch(error => next(error));
    }

    obtenerLeidasDeUsuario = (req, res, next) => {
        const idUsuario = req.params.idUsuario;

        this.validator.checkObtenerNotiUsuario(idUsuario)
            .then(() => this.usuariosService.obtenerNotisUsuario(idUsuario, true))
            .then(notificaciones =>  res.status(200).json(notificaciones))
            .catch(error => next(error));
    }*/

    obtenerNotificacionesDeUsuario = (req, res, next) => {
        const idUsuario = req.params.idUsuario;
        //Es una string o undefined. hay que hacerlo bool
        const estadoLeidaQuery = req.query.estadoLeida;

        let estadoLeidaFiltro = null;

        // Convertir la string del query parameter a booleano, si está presente.
        if (estadoLeidaQuery !== undefined) {
            estadoLeidaFiltro = estadoLeidaQuery.toLowerCase() === 'true';
        }
        else estadoLeidaFiltro = false;
        //si es undefined, trae las no leidas por defecto

        this.validator.checkObtenerNotiUsuario(idUsuario)
            // El Service recibe el ID y el filtro booleano (true/false/null)
            .then(() => this.usuariosService.obtenerNotisUsuario(idUsuario, estadoLeidaFiltro))
            .then(notificaciones => res.status(200).json(notificaciones))
            .catch(error => next(error));
    }
}