
import {PedidosService} from "../services/PedidosService";
import {UsuariosService} from "../services/UsuariosService";
import {Validator} from "../validation/Validator";
import {NotificacionService} from "../services/NotificacionService";
import {Mapper} from "/Mapper.js";
import {ErrorNotFound} from "../validation/errores/ErrorNotFound";
import {ErrorNotPermitted} from "../validation/errores/ErrorNotPermitted";
import {Moneda} from "../domain/Moneda";
import {cambioEstadoPedidoSchema} from "/Schemas.js";
import {pedidoSchema} from "/Schemas.js";

export class PedidosController{

    constructor() {
        if (PedidosController.instance) {
            return PedidosController.instance;
        }
        PedidosController.instance = this;
    }

    crearPedido(req, res) {
        try{
            const body = req.body;
            const data = Mapper.constructor().schemaOf(body, pedidoSchema);

            Validator.constructor().checkBodyCrearPedido(data);

            const pedido = PedidosService.constructor().crearPedido(data);
            res.status(201).json(pedido);

        } catch (error) {
            res.status(error.status).json({ message: error.message });
        }
    }

    obtenerPorID(req, res) {
        try {
            const idPedido = req.params.id;
            const idUsuario = req.params.usuario; // CAMBIAR CUANDO MANEJEMOS SESIONES

            Validator.constructor().checkBodyBuscarPedido(idPedido, idUsuario);

            const pedido = PedidosService.constructor().obtenerPedidoPorID(idPedido);
            res.status(200).json(pedido);

        } catch (error) {
            res.status(error.status).json({ message: error.message });
        }
    }

    getPedidosDeUsuario(req, res) {
        try {
            const idUsuario = req.params.id;

            Validator.constructor().checkObtenerPedidosUsuario(idUsuario);

            const pedidosUsuario = PedidosService.constructor().obtenerPedidosDeUsuario(idUsuario);

            res.status(200).json(pedidosUsuario);

        } catch (error) {
            res.status(error.status).json({ message: error.message });
        }
    }

    cambiarEstadoPedido(req, res) {
        try{
            const body = req.body;
            const idPedido = req.params.idPedido;

            const {idUsuario, nuevoEstado, motivo} = Mapper.constructor().schemaOf(body, cambioEstadoPedidoSchema);

            Validator.constructor().checkBodyCambioEstadoPedido(idPedido, idUsuario, nuevoEstado);

            const pedido = PedidosService.constructor().actualizarEstado(idPedido, nuevoEstado, idUsuario, motivo);

            NotificacionService.constructor().notificarUsuarioPorCambioEstado(pedido, nuevoEstado);

            res.status(200).json(pedido);

        } catch (error) {

            res.status(error.status).json({message: error.message});
        }
    }
}




