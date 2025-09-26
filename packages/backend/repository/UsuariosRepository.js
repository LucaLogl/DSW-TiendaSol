import {Repository} from "./Repository.js";

export class UsuariosRepository extends Repository {

    constructor() {
        super();
        this.usuarios = [];
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;

    }
}

