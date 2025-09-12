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
    obtenerPorID(id) {
        return this.usuarios.find((usuario) => usuario.id === id);
    }

    existeUsuario(idUsuario) {
        return this.usuarios.some(usuario => usuario.id === idUsuario);
    }
}

