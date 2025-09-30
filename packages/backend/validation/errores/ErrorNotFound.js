
export class ErrorNotFound extends Error {

    constructor(message) {
        super(message)
        this.status = 404;
        this.name = "ErrorNotFound";

    }
}

export class ProductNotFound extends ErrorNotFound {
    constructor(id) {
        super(`Producto con id ${id} no encontrado`);
        this.name = "ProductNotFound";
    }
}

export class UserNotFound extends ErrorNotFound {
    constructor(id) {
        super(`Usuario con id ${id} no encontrado`);
        this.name = "UserNotFound";
    }
}

export class PedidoNotFound extends ErrorNotFound { //pedidos
    constructor(id) {
        super(`Carrito con id ${id} no encontrado`);
        this.name = "PedidoNotFound";
    }
}

export class UbicacionNotFound extends ErrorNotFound { //ubicaciones
    constructor(latitud, longitud) {
        super(`Ubicacion con latitud, longitud ${latitud, longitud} no encontrado`);
        this.name = "ubicacionNotFound";
    }}