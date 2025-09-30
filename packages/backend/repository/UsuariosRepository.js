import {Repository} from "./Repository.js";
import {UsuarioModel} from "../domain/usuario/Usuario.js";

export class UsuariosRepository extends Repository {

    constructor() {
        super();
        this.usuarios = [];
        this.model=UsuarioModel;
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;

    }
}

