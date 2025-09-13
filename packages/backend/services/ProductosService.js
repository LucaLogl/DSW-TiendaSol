import {ProductosRepository} from "../repository/ProductosRepository";

export class ProductosService{

    constructor() {
        if (ProductosService.instance) {
            return ProductosService.instance;
        }
        this.nextId = 1;
        ProductosService.instance = this;
    }

    existeProducto(idProducto) {
        return ProductosRepository.constructor().existeProducto(idProducto);
    }

    obtenerPorID(idProducto) {
        return ProductosRepository.constructor().obtenerPorID(idProducto);
    }
}