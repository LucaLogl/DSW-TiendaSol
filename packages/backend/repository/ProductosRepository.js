import {ErrorNotFound} from "../validation/errores/ErrorNotFound";

export class ProductosRepository{

    constructor() {
        if (ProductosRepository.instance) {
            return ProductosRepository.instance;
        }
        ProductosRepository.instance = this;
        this.productos = [];
    }
    agregarProducto(producto){}
    eliminarProducto(producto){}

    obtenerPorID(id){

        const producto = this.productos.find((product) => product.id === id);
        if (!producto) {
            throw new ErrorNotFound(404, "ERROR: No se encontro el pedido.");
        }
        return producto;
    }
    existeProducto(idProducto) {
        return this.productos.some((producto) => producto.id === idProducto);
    }

}

