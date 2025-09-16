
import {PedidosService} from "../services/services/PedidosService.js";
import {Validator} from "../validation/Validator.js";
import {NotificacionService} from "../services/services/NotificacionService.js";
import {Mapper} from "./Mapper.js";
import {cambioEstadoPedidoSchema} from "./Schemas.js";
import {pedidoSchema} from "./Schemas.js";

export class PedidosController{

    constructor() {
        if (PedidosController.instance) {
            return PedidosController.instance;
        }
        PedidosController.instance = this;
        this.mapper = new Mapper();
        this.validator = new Validator();
        this.pedidosService = new PedidosService();
        this.notificacionService = new NotificacionService();
    }

    crearPedido = (req, res, next) => {

        try {
            const body = req.body;
            const data = this.mapper.schemaOf(body, pedidoSchema);

            this.validator.checkBodyCrearPedido(data);

            const pedido = this.pedidosService.crearPedido(data);

            this.notificacionService.notificarUsuarioCreacionPedido(pedido);

            res.status(201).json(pedido);
        }
        catch (error) {
            next(error);
        }

    }

    obtenerPorID = (req, res, next) => {

        try {
            const idPedido = Number(req.params.id);
            const idUsuario = Number(req.params.idUsuario); // CAMBIAR CUANDO MANEJEMOS SESIONES
            this.validator.checkBodyBuscarPedido(idPedido, idUsuario);

            const pedido = this.pedidosService.obtenerPedidoPorID(idPedido);

            res.status(200).json(pedido);

        }
        catch (error){
            next(error);
        }
    }

    getPedidosDeUsuario=(req, res, next) => {

        try{
            const idUsuario = Number(req.params.id);

            this.validator.checkObtenerPedidosUsuario(idUsuario);

            const pedidosUsuario = this.pedidosService.obtenerPedidosDeUsuario(idUsuario);

            res.status(200).json(pedidosUsuario);
        } catch (error) {
            next(error);
        }

    }

    cambiarEstadoPedido = (req, res, next) => {

        try {
            const body = req.body;

            const idPedido = Number(req.params.idPedido);

            const {idUsuario, nuevoEstado, motivo} = this.mapper.schemaOf(body, cambioEstadoPedidoSchema);

            this.validator.checkBodyCambioEstadoPedido(idPedido, idUsuario, nuevoEstado);

            const pedido = this.pedidosService.actualizarEstado(idPedido, nuevoEstado, idUsuario, motivo);

            this.notificacionService.notificarUsuarioPorCambioEstado(pedido, nuevoEstado);

            res.status(200).json(pedido);

        }
        catch (error) {
            next(error);
        }

    }
}




