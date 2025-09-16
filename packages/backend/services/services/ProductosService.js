import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {UsuariosService} from "./UsuariosService.js";
import {Producto} from "../../domain/Producto.js";

export class ProductosService{

    constructor() {
        if (ProductosService.instance) {
            return ProductosService.instance;
        }
        this.nextId = 1;
        ProductosService.instance = this;
        this.productosRepository = new ProductosRepository();
        this.usuariosService = new UsuariosService();
    }

    existeProducto(idProducto) {
        return this.productosRepository.existeProducto(idProducto);
    }

    obtenerPorID(idProducto) {
        return this.productosRepository.obtenerPorID(idProducto);
    }
    crearProducto(body) {
        const vendedor = this.obtenerUsuario(body.vendedor);
        const nuevoProducto = new Producto(
            this.nextId++,
            vendedor,
            body.nombre,
            body.titulo,
            body.descripcion,
            body.categorias,
            body.precio,
            body.moneda,
            body.stock,
            body.imagenes,
            body.archivo
        );
        return this.productosRepository.agregarProducto(nuevoProducto);
    }

    obtenerUsuario(id) {
        return this.usuariosService.obtenerPor(id);
    }
}