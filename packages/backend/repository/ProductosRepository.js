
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
        return this.productos.find((producto) => producto.id === id);
    }

}

