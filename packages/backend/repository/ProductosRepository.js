import {ErrorNotFound} from "../validation/errores/ErrorNotFound.js";
import { Repository } from "./Repository.js";

export class ProductosRepository extends Repository {

    constructor() {
        super();
        this.productos; // referencia a la colección genérica
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;

    }

}

