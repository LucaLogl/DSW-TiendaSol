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

    existeUsuario(id) {
        return this.usuarios.some(usuario => usuario.id === id);
    }
}

