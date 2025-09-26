import {ProductosRepository} from "../../repository/ProductosRepository.js";

export class ProductosService{

    constructor() {

        this.nextId = 1;
        this.productosRepository = ProductosRepository.instance();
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
}