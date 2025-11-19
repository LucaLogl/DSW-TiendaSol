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

    obtenerVendedoresPorNombre(nombre, page = 1, limit = 10) {
        // Convertir a número y forzar mínimo 1
        page = Math.max(1, Number(page));
        limit = Math.max(1, Number(limit));

        let filtrado = { tipo: "VENDEDOR" };

        if (nombre) {
            filtrado.nombre = { $regex: nombre, $options: "i" };
        }


        const skip = (page - 1) * limit;

        return Promise.all([
            this.model.find(filtrado, null, { skip, limit }).exec(),
            this.model.countDocuments(filtrado).exec()
        ]).then(([usuarios, total]) => ({
            usuarios,
            total
        }));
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

