import express from "express";
import {UsuariosController} from "../controller/UsuariosController.js";

export default function usuariosRoutes(){
    const path = "/usuarios";
    const router = express.Router();

    const controller = new UsuariosController();

    //Crear un vendedor
    router.post(path + "/vendedores", controller.crearUsuario)

    //Crear un comprador
    router.post(path + "/compradores", controller.crearUsuario)

    // Obtener todos los vendedores
    router.get(path + "/vendedores", controller.obtenerVendedores);

    //Obtener un producto por Vendedor y parametros extras
    //router.get(path + "/vendedores/:idVendedor", controller.obtenerPorVendedor);

    //Obtener productos de un vendedor con nombre TODO: cambiar ruta
    router.get(path + "/vendedores/:idVendedor/productos", controller.obtenerProductosVendedor);

    //Obtener un vendedor por nombre
    router.get(path + "/vendedores", controller.obtenerVendedor);

    // Obtener pedidos de un usuario
    router.get(path + "/:id/pedidos", controller.getPedidosDeUsuario)

    //Obtener lista de notificacions de usuario (ej: /usuarios/123/notificaciones?leida=true)
    router.get(path + "/:idUsuario/notificaciones", controller.obtenerNotificacionesDeUsuario);

    // Obtener un usuario por ID
    router.get(path + "/:idUsuario", controller.obtenerUsuarioPorID);

    //cambiar la direccion de un usuario
    router.patch(path + "/:idUsuario/direccion", controller.cambiarDireccionUsuario);


    return router;
}