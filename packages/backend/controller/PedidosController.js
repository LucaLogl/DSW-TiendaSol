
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
        const body = req.body;
        const data = this.mapper.schemaOf(body, pedidoSchema);

        this.validator.checkBodyCrearPedido(data).then(() =>
              this.pedidosService.crearPedido(data))
                  .then(pedido => {
                      this.notificacionService.notificarUsuarioCreacionPedido(pedido);
                      const pedidoDTO = this.pedidosService.toDTO(pedido);
                      res.status(201).json(pedidoDTO);
                  })
                  .catch(error => {
                      next(error);
                  });
    }


    obtenerPorID = (req, res, next) => {
        const idPedido = req.params.id;

        this.validator.checkBodyBuscarPedido(idPedido);

        this.pedidosService.obtenerPedidoPorID(idPedido)
            .then(pedido => {
                const pedidoDTO = this.pedidosService.toDTO(pedido);
                res.status(200).json(pedidoDTO)
            })
            .catch(error => next(error));
    }


    cambiarEstadoPedido = (req, res, next) => {
        const body = req.body;
        const idPedido = Number(req.params.idPedido);
        const { idUsuario, nuevoEstado, motivo } = this.mapper.schemaOf(body, cambioEstadoPedidoSchema);

        this.validator.checkBodyCambioEstadoPedido(idPedido, idUsuario, nuevoEstado)
            .then(() => this.pedidosService.actualizarEstado(idPedido, nuevoEstado, idUsuario, motivo))
            .then(pedido => this.notificacionService.notificarUsuarioPorCambioEstado(pedido, nuevoEstado).then(() => pedido))
            .then(pedido => res.status(200).json(this.pedidosService.toDTO(pedido)))
            .catch(error => next(error));
    }

}




