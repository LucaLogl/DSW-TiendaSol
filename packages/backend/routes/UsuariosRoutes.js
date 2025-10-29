import express from "express";
import {UsuariosController} from "../controller/UsuariosController.js";

export default function usuariosRoutes(){
    const path = "/usuarios";
    const router = express.Router();

    const controller = new UsuariosController();

    //Crear un vendedor
    router.post(path + "/vendedores", controller.crearUsuario)
    //router.post(path + "/vendedores", (req, res, next) => controller.crearUsuario(req, res, "VENDEDOR", next))

    //Crear un comprador
    router.post(path + "/compradores", controller.crearUsuario)
    //router.post(path + "/compradores",  (req, res, next) => controller.crearUsuario(req, res, "COMPRADOR", next))

    // Obtener pedidos de un usuario
    router.get(path + "/:id/pedidos", controller.getPedidosDeUsuario)

    //Obtener lista de notificacions de usuario (ej: /usuarios/123/notificaciones?leida=true)
    router.get(path + "/:idUsuario/notificaciones", controller.obtenerNotificacionesDeUsuario);

    //Obtener un producto por Vendedor y parametros extras
    router.get(path + "/vendedores/:idVendedor", controller.obtenerPorVendedor);

    //Obtener productos de un vendedor con nombre
    router.get(path + "/:idVendedor/productos", controller.obtenerVendedor);

    router.get(path + "/:idUsuario", controller.obtenerUsuario);

    router.get(path + "/vendedores", controller.obtenerVendedores);

    return router;
}