import {ProductosRepository} from "../../repository/ProductosRepository.js";

export class ProductosService{

    constructor() {
        if (ProductosService.instance) {
            return ProductosService.instance;
        }
        this.nextId = 1;
        ProductosService.instance = this;
        this.productosRepository = new ProductosRepository();
    }

    existeProducto(idProducto) {
        return this.productosRepository.existeProducto(idProducto);
    }

    obtenerPorID(idProducto) {
        return this.productosRepository.obtenerPorID(idProducto);
    }
}