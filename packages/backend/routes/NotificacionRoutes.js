import {NotificacionesController} from "../controller/NotificacionesController.js";
import express from "express";


export default function notificacionesRoutes(){
    const path = "/notificaciones";
    const router = express.Router();

    const controller = NotificacionesController.instance();

    //Marcar Noti como leida
    router.patch(path, controller.marcarComoLeida)

    //Obtener lista de notificacions sin leer de usuario
    router.get(path+"/usuario/:idUsuario", controller.obtenerNoLeidasDeUsuario)

    //Obtener lista de notificacions leidas de usuario
    router.get(path+"/leidas/usuario/:idUsuario", controller.obtenerLeidasDeUsuario)

    return router;
}