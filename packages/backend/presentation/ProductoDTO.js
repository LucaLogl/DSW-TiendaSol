export class ProductoDTO {
    constructor({ _id, vendedor, nombre, descripcion, categorias, precio, moneda, stock, imagenes, fechaAlta, fechaModificacion, activo }) {
        this.id = _id;
        this.vendedor = vendedor;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.categorias = categorias;
        this.precio = precio;
        this.stock = stock;
        this.moneda = moneda;
        this.imagenes = imagenes;
    }
}