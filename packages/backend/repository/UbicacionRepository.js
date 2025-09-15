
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
        return this.ubicaciones.find(u => u.latitud === latitud && u.longitud === longitud);
    }

    agregarUbicacion(ubicacion) {
        this.ciudades.push(ubicacion.ciudad);
        this.provincias.push(ubicacion.obtenerProvincia());
        this.paises.push(ubicacion.obtenerPais());
        this.ubicaciones.push(ubicacion);
    }

    eliminarUbicacion(id) {
        this.ubicaciones = this.ubicaciones.filter(u => u.id !== id);
    }
}
