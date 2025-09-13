export class Producto {

    constructor(id, vendedor, nombre, titulo, descripcion, categorias, precio, moneda, stock, imagenes, archivo) {
        this.id = id;
        this.vendedor = vendedor;
        this.nombre = nombre;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.categorias = categorias;
        this.precio = precio;
        this.moneda = moneda;
        this.stock = stock;
        this.imagenes = imagenes;
        this.archivo = archivo;
        this.fechaAlta = new Date(Date.now());
        this.fechaModificacion = new Date(Date.now());
        this.activo = true;
    }

    estaDisponible(cantidad) {
        return this.activo && this.stock >= cantidad;
    }

    reducirStock(cantidad) {
        if (this.estaDisponible(cantidad)) {
            this.stock -= cantidad;
            this.fechaModificacion = new Date(Date.now());
        }else {
            const error = new Error('No hay stock suficiente en el producto ');
            error.producto = this.nombre;
            error.productoId = this.id;
            throw error;
        }
    }
    // TODO funcion de prod disponible

    aumentarStock(cantidad) {
        this.stock += cantidad;
        this.fechaModificacion = new Date(Date.now());
    }
}