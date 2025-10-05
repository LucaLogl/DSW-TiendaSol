import pedidosRoutes from "./PedidosRoutes.js";
import usuariosRoutes from "./UsuariosRoutes.js";
import productosRoutes from "./ProductosRoutes.js";
import notificacionesRoutes from "./NotificacionRoutes.js";
import {additionalRoutes} from "./AdditionalRoutes.js";

const routes=[
    pedidosRoutes(),
    productosRoutes(),
    usuariosRoutes(),
    notificacionesRoutes(),
    additionalRoutes(),
]

export default routes;