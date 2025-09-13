export class Usuario {

    constructor(id, nombre, email, telefono, tipo) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.tipo = tipo;
        this.fechaAlta = new Date(Date.now());
    }



}