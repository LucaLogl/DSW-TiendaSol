import {ErrorNotFound} from "../../validation/errores/ErrorNotFound.js";
import {Credencial} from "../../domain/usuario/Credencial.js";
import {CredencialesRepository} from "../../repository/CredencialesRepository.js";
import {ErrorInternalServer} from "../../validation/errores/ErrorInternalServer.js";
import bcrypt from "bcrypt";

export class CredencialesService {

    constructor() {
        this.credencialesRepository = CredencialesRepository.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;

    }

    createCredentials(credentials, usuario) {
        return this.hashPassword(credentials.password)
            .then(hashedPassword => {
                const credencialData = {
                    email: credentials.email,
                    password: hashedPassword,
                    usuario: usuario
                };
                return new Credencial(credencialData);
            })
            .catch(error => {
                throw new ErrorInternalServer("No se pudo crear el usuario: " + error.message);
            });
    }

    hashPassword(password) {
        return bcrypt.hash(password, 10);
    }

    obtenerUsuarioPorDimensiones(email, password) {
        return this.credencialesRepository
            .obtenerPorDimensiones(email, password)
            .then(usuarioCredentials => {
                if (!usuarioCredentials) {
                    throw new ErrorNotFound("Usuario no encontrado");
                }
                return usuarioCredentials;
            });
    }

    obtenerEmailPorIdUsuario(idUsuario) {
        return this.credencialesRepository
            .obtenerEmailPorIdUsuario(idUsuario)
            .then(email => {
                if (!email) {
                    throw new ErrorNotFound("Credencial no encontrada");
                }
                return email;
            });
    }

    agregarCredencial(credencial) {
        return this.credencialesRepository.agregar(credencial);
    }

    yaExisteUsuarioMail(email, tipo) {
        return this.credencialesRepository.yaExisteUsuarioMail(email, tipo);
    }

}

export const credencialesService = CredencialesService.instance();

