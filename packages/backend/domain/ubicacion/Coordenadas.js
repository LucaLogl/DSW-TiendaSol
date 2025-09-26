
export class Coordenadas{

    constructor(lat, long){
        this.lat = lat;
        this.long = long;
    }
}
export const schemaCoordenadas = new Schema({
    lat: {type: Number, required: true},
    long: {type: Number, required: true},
});