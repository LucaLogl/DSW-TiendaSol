import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {UsuariosService} from "./UsuariosService.js";
import {Producto} from "../../domain/Producto.js";

export class ProductosService{

    constructor() {

        this.nextId = 1;
        this.productosRepository = ProductosRepository.instance();
        this.usuariosService = UsuariosService.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    existeProducto(idProducto) {
        return this.productosRepository.existe(idProducto);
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
        this.productosRepository.agregar(nuevoProducto);
        return nuevoProducto;
    }

    obtenerUsuario(id) {
        return this.usuariosService.obtenerPor(id);
    }
}