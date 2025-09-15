
export class Ubicacion{

    constructor(coordenadas, ciudad) {
        this.coordenadas = coordenadas;
        this.ciudad = ciudad;
        this.id = ciudad.id;
    }

    obtenerCiudad() {
        return this.ciudad;
    }

    obtenerCoordenadas() {
        return this.coordenadas;
    }

    obtenerProvincia() {
        return this.ciudad.provincia;
    }

    obtenerPais() {
        return this.obtenerProvincia().pais;
    }
}