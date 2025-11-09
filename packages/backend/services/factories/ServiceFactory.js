import { UsuariosService } from "../services/UsuariosService.js";
import { PedidosService } from "../services/PedidosService.js";
import { ProductosService } from "../services/ProductosService.js";

const usuariosService = new UsuariosService();
const productosService = new ProductosService(usuariosService);
const pedidosService = new PedidosService(usuariosService, productosService);
usuariosService.setPedidosService(pedidosService);
usuariosService.setProductosService(productosService);

export { usuariosService, pedidosService, productosService };
