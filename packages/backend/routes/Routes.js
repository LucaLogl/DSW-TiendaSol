import pedidosRoutes from "./PedidosRoutes.js";
import usuariosRoutes from "./UsuariosRoutes.js";
import productosRoutes from "./ProductosRoutes.js";
import notificacionesRoutes from "./NotificacionRoutes.js";
import {additionalRoutes} from "./AdditionalRoutes.js";
import credencialesRoutes from "./CredencialesRoutes.js";

const routes=[
    pedidosRoutes(),
    productosRoutes(),
    usuariosRoutes(),
    notificacionesRoutes(),
    additionalRoutes(),
    credencialesRoutes()
]

export default routes;