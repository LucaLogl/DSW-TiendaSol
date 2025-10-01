import {Repository} from "./Repository.js";
import {UbicacionModel} from "../domain/ubicacion/Ubicacion.js";
import {UbicacionNotFound} from "../validation/errores/ErrorNotFound.js";


export class UbicacionRepository extends Repository {

    constructor() {
        super(UbicacionModel); // paso el modelo a la clase base
    }

    static instance() {
        this._singleton ||= new this();
        return this._singleton;
    }

    /*obtenerUbicacion(latitud, longitud) {
       return this.model.findOne({ latitud, longitud })
           .then(result => {
           if (!result) throw new UbicacionNotFound(latitud, longitud);
           return result;
       });
   }*/
    obtenerUbicacion(latitud, longitud) {
        return this.model.find({
            ubicacion: {
                $near: {
                    $geometry: {type: "Point", coordinates: [longitud, latitud]},
                    $distanceField: "dist.calculated",
                    $spherical: true,
                    $maxDistance: 1000 // metros
                }
            }
        })
    }
}