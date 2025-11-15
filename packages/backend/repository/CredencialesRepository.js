import {Repository} from "./Repository.js";
import {CredencialModel} from "../domain/usuario/Credencial.js";
import bcrypt from "bcrypt";

export class CredencialesRepository extends Repository {

    constructor() {
        super();
        this.model = CredencialModel;
    }

    static instance() {
        this._singleton ||= new this();
        return this._singleton;
    }

    obtenerPorDimensiones(email, passwordUsuario) {
        const filtro = { email: email };


        return this.model.findOne(filtro, null, null)
            .then(credentials => {
                if (!credentials)return null;
                return bcrypt.compare(passwordUsuario, credentials.password)
                    .then(isValid => isValid ? credentials : null);
            });
    }

    yaExisteUsuarioMail(email, tipo) {

        const filtro = { email: email };

        return this.model.findOne(filtro, null, null).populate('usuario')
            .then(credencial => {
                if (!credencial) return false;
                return credencial.usuario.tipo === tipo;
            })
            .catch(() => false);
    }

    obtenerEmailPorIdUsuario(idUsuario) {
        const filtro = { usuario: idUsuario };

        return this.model.findOne(filtro, null, null)
            .then(credencial => {
                if (!credencial) return null;
                return credencial.email;
            });
    }
}

