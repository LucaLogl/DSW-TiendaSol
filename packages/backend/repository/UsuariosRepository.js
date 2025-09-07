export class UsuariosRepository {

    constructor() {
        if (UsuariosRepository.instance) {
            return UsuariosRepository.instance;
        }
        UsuariosRepository.instance = this;
        this.usuarios = [];
    }

    agregarUsuario() {
    }

    eliminarUsuario() {
    }

    existeUsuario(idUsuario) {
        return this.usuarios.some(usuario => usuario.id === idUsuario);
    }

    obtenerPorID(idUsuario) {
        return this.usuarios.find(usuario => usuario.id === idUsuario) || null;
    }
}

