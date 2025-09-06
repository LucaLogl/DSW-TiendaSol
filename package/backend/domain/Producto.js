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
    //TODO: manejar errores dps
    reducirStock(cantidad) {
        if (this.estaDisponible(cantidad)) {
            this.stock -= cantidad;
            this.fechaModificacion = new Date(Date.now());
        }else {
            throw new Error('No hay stock suficiente');
        }
    }

    aumentarStock(cantidad) {
        this.stock += cantidad;
        this.fechaModificacion = new Date(Date.now());
    }
}