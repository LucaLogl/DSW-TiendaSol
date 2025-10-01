export class ProductoDTO {
    constructor({ _id, vendedor, nombre, titulo, descripcion, categorias, precio, moneda, stock, imagenes, fechaAlta, fechaModificacion, activo }) {
        this.id = _id;
        this.vendedor = vendedor.nombre;
        this.nombre = nombre;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.categorias = categorias;
        this.precio = precio;
        this.stock = stock;
        this.moneda = moneda;
        this.imagenes = imagenes;
    }
}