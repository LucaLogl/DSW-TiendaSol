import pedidosRoutes from "./PedidosRoutes.js";
import usuariosRoutes from "./UsuariosRoutes.js";
import productosRoutes from "./ProductosRoutes.js";

const routes=[
    pedidosRoutes(),
    productosRoutes(),
    usuariosRoutes(),
]
export default routes;