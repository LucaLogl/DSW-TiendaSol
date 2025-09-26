import {schemaProvincia} from "./Provincia.js";

export class Ciudad {

    constructor(ciudad, provincia) {
        this.ciudad = ciudad;
        this.provincia = provincia;
    }

    obtenerPais() {
        return this.provincia.pais;
    }
}

export const schemaCiudad = {
    ciudad: { type: String, required: true },
    provincia : { type: schemaProvincia, required: true },
}