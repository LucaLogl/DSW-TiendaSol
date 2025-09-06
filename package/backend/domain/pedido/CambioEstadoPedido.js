
export class CambioEstadoPedido {

    constructor(estado, usuario, motivo) {
        this.fecha = new Date(Date.now());
        this.estado = estado;
        this.usuario = usuario;
        this.motivo = motivo;
    }
}