import {PedidosController} from "../controller/PedidosController.js";
import express from "express";

const path = "/pedidos";

export default function pedidosRoutes(){

    const router = express.Router();

    const controller = new PedidosController();

    //Crear un pedido
    router.post(path, controller.crearPedido)

    //Obtener un pedido por ID
    router.get(path+"/:id", controller.obtenerPorID)

    // Obtener pedidos de un usuario
    router.get(path+"/:id", controller.getPedidosDeUsuario)

    // Cambiar estado de un pedido
    router.patch(path + "/:idPedido", controller.cambiarEstadoPedido);


    return router;
}
