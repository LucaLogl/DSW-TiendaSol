
export class VendedorDTO {
    constructor(usuario, productosActivos, productosVendidos, cantPedidosRealizados) {
        this.id = usuario._id;
        this.nombre = usuario.nombre;
        this.telefono = usuario.telefono;
        this.tipo = usuario.tipo;
        this.fechaAlta = usuario.fechaAlta;
        this.imagenPerfil = usuario.imagenPerfil || null;
        this.direccion = {
            calle: usuario.direccion.calle,
            altura: usuario.direccion.altura,
            codigoPostal: usuario.direccion.codigoPostal,
            descripcion: usuario.direccion.descripcion || null,
            ubicacion: {
                ciudad: usuario.direccion.ubicacion.ciudad,
                provincia: usuario.direccion.ubicacion.provincia,
                pais: usuario.direccion.ubicacion.pais
            },
        };
        this.productosActivos = productosActivos;
        this.productosVendidos = productosVendidos;
        this.email = usuario.email;
    };
}


