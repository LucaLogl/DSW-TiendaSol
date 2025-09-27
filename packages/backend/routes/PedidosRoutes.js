import {PedidosController} from "../controller/PedidosController.js";
import express from "express";


export default function pedidosRoutes(){
    const path = "/pedidos";
    const router = express.Router();

    const controller = PedidosController.instance();

    //Crear un pedido
    router.post(path, controller.crearPedido)

    //Obtener un pedido por ID

    router.get(path+"/:id", controller.obtenerPorID)

    // Obtener pedidos de un usuario
    //TODO: pasar a UsuariosRoutes ?
    router.get("/usuarios/:id/pedidos", controller.getPedidosDeUsuario)

    // Cambiar estado de un pedido
    router.patch(path + "/:idPedido", controller.cambiarEstadoPedido);


    return router;
}
