
export class Ubicacion{

    constructor(coordenadas, ciudad) {
        this.coordenadas = coordenadas;
        this.ciudad = ciudad;
    }

    obtenerCiudad() {
        return this.ciudad;
    }

    obtenerCoordenadas() {
        return this.coordenadas;
    }

    obtenerProvincia() {
        // TODO
    }

    obtenerPais() {
        // TODO
    }
}