
export class UbicacionRepository {

    constructor() {
        if (UbicacionRepository.instance) {
            return UbicacionRepository.instance;
        }
        UbicacionRepository.instance = this;
        this.ubicaciones = [];
        this.ciudades = [];
        this.provincias = [];
        this.paises = [];
    }
    obtenerUbicacion(latitud, longitud) {
        // TODO
    }

    agregarUbicacion(ubicacion) {
        // TODO
    }

    eliminarUbicacion(id) {
        // TODO
    }
}
