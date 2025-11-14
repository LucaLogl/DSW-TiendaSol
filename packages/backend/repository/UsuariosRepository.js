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

    obtenerVendedoresPorNombre(nombre) {
        let filtrado={tipo: "vendedor"};

        if(nombre){
            filtrado.nombre={ $regex: nombre, $options: "i" };
        }

        return this.model.find(filtrado, null, null);
    }

    obtenerTodos(tipo) {
        const filtro = {tipo: tipo,};
        return this.model.find(filtro);
    }

    actualizarDireccion (id, nuevaDireccion) {
        const filtro = { _id: id };
        const actualizacion = { direccion: nuevaDireccion };
        return this.model.findOneAndUpdate(filtro, actualizacion, { new: true });
    }
}

