import {ErrorNotFound} from "../validation/errores/ErrorNotFound.js";

export class ProductosRepository{

    constructor() {
        if (ProductosRepository.instance) {
            return ProductosRepository.instance;
        }
        ProductosRepository.instance = this;
        this.productos = [];
    }

    agregarProducto(producto) {
        return this.productos.push(producto);
    }

    eliminarProducto(id) {
        const index = this.productos.findIndex(prod => prod.id === id);
        this.productos.splice(index, 1);
    }

    obtenerPorID(id){
        return this.productos.find((product) => product.id === id);
    }

    existeProducto(idProducto) {
        return this.productos.some((producto) => producto.id === idProducto);
    }



}

