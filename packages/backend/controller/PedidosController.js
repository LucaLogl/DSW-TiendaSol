
import {PedidosService} from "../services/services/PedidosService.js";
import {Validator} from "../validation/Validator.js";
import {NotificacionService} from "../services/services/NotificacionService.js";
import {Mapper} from "./Mapper.js";
import {cambioEstadoPedidoSchema} from "./Schemas.js";
import {pedidoSchema} from "./Schemas.js";
import {PedidoDTO} from "../presentation/PedidoDTO.js";

export class PedidosController{

    constructor() {
        this.mapper = Mapper.instance();
        this.validator = Validator.instance();
        this.pedidosService = PedidosService.instance();
        this.notificacionService = NotificacionService.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    crearPedido = (req, res, next) => {
        try {
            const body = req.body;
            const data = this.mapper.schemaOf(body, pedidoSchema);

            this.validator.checkBodyCrearPedido(data);

            this.pedidosService.crearPedido(data)
                .then(pedido => {
                    this.notificacionService.notificarUsuarioCreacionPedido(pedido);

                    const pedidoDTO = new PedidoDTO(pedido);

                    res.status(201).json(pedidoDTO);
                })
                .catch(error => {
                    next(error);
                });

        } catch (error) {
            next(error);
        }
    }

    /*
    crearPedido = (req, res, next) => {
    const body = req.body;
    const data = this.mapper.schemaOf(body, pedidoSchema);

    this.validator.checkBodyCrearPedido(data);

    this.pedidosService.crearPedido(data)
    .then(pedido => {
        return this.notificacionService.notificarUsuarioCreacionPedido(pedido)
            .then(() => pedido); // Retorna el pedido para el siguiente then
    })
    .then(pedido => {
        const pedidoDTO = new PedidoDTO(pedido);
        res.status(201).json(pedidoDTO);
    })
    .catch(next);
}
    */

    obtenerPorID = (req, res, next) => {

        try {
            const idPedido = Number(req.params.id);
            const idUsuario = Number(req.params.idUsuario); 

            this.validator.checkBodyBuscarPedido(idPedido);

            const pedido = this.pedidosService.obtenerPedidoPorID(idPedido);

            const pedidoDTO = new PedidoDTO(pedido);

            res.status(200).json(pedidoDTO);

        }
        catch (error){
            next(error);
        }
    }

    //TODO: pasar a UsuariosController ?
    getPedidosDeUsuario=(req, res, next) => {

        try{
            const idUsuario = Number(req.params.id);

            this.validator.checkObtenerPedidosUsuario(idUsuario);

            const pedidosUsuario = this.pedidosService.obtenerPedidosDeUsuario(idUsuario);
            
            const pedidosDTO = pedidosUsuario.map(pedido => new PedidoDTO(pedido));

            res.status(200).json(pedidosDTO);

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

            const pedidoDTO = new PedidoDTO(pedido);

            res.status(200).json(pedidoDTO);

        }
        catch (error) {
            next(error);
        }

    }
}




