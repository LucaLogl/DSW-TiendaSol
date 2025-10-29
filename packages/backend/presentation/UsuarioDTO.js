
export class UsuarioDTO {
    constructor ({id, nombre, email, tipo, direccion, imagenPerfil, fechaAlta, telefono}, productosActivos, productosVendidos) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.tipo = tipo;
        this.direccion = direccion;
        this.imagenPerfil = imagenPerfil;
        this.fechaAlta = fechaAlta;
        this.telefono = telefono;
        this.productosActivos = productosActivos;
        this.productosVendidos = productosVendidos;
    }
}