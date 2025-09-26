import {schemaPais} from "./Pais.js";
import { Schema } from 'mongoose';

export class Provincia {

    constructor(provincia, pais) {
        this.provincia = provincia;
        this.pais = pais;
    }

}

export const schemaProvincia = new Schema ( {
    provincia: { type: String, required: true },
    pais: { type: schemaPais, required: true }
});

