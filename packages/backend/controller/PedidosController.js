
import {PedidosService} from "../services/PedidosService";
import {UsuariosService} from "../services/UsuariosService";
import {Validator} from "../validation/Validator";
import {Mapper} from "/Mapper.js";
import {ErrorNotFound} from "../validation/errores/ErrorNotFound";
import {ErrorNotPermitted} from "../validation/errores/ErrorNotPermitted";
import {Moneda} from "../domain/Moneda";
import {pedidoSchema} from "/Mapper.js";
import {cambioEstadoPedidoSchema} from "/Mapper.js";


/*

    - CAMBIAR EN TODAS LAS FUNCIONALIDADES PARA QUE USEN ESE VALIDATOR
    - CAMBIAR QUE TODAS LAS CLASES SINGLETON, no lo sean porque no es necesario.
    - REVISAR LAS FUNCIONALIDADES QUE HICIERON LOS CHICOS, QUE TOD0 ESTE ACORDE, REVISAR LOS FLUJOS.
    - HACER TESTS

    */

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

            Validator.constructor().checkBodyCrearPedido(res, data);

            const pedido = PedidosService.constructor().crearPedido(data);
            res.status(201).json(pedido);

        } catch (error) {
            res.status(error.status).json({ message: error.message });
        }
    }

    obtenerPorID(req, res) {
        try {
            const idPedido = req.params.id;

            Validator.constructor().checkIdPedido(res, idPedido); // REVISAR SI ES NECESARIO

            const pedido = PedidosService.constructor().obtenerPorID(idPedido);
            res.status(200).json(pedido);

        } catch (error) {
            res.status(error.status).json({ message: error.message });
        }
    }

    getPedidosDeUsuario(req, res) {
        try {
            const idUsuario = req.params.id;

            Validator.constructor().checkIdUsuario(res, idUsuario);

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
            res.status(200).json(pedido);

        } catch (error) {
            res.status(error.status).json({message: error.message});
        }
    }
}




