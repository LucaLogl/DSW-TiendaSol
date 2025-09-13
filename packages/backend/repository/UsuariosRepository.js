export class UsuariosRepository {

    constructor() {
        if (UsuariosRepository.instance) {
            return UsuariosRepository.instance;
        }
        UsuariosRepository.instance = this;
        this.usuarios = [];
    }

    agregarUsuario(usuario) {
        this.usuarios.push(usuario);
    }

    eliminarUsuario(id) {
        const index = this.usuarios.findIndex(usuario => usuario.id === id);
        if (index !== -1) {
            this.usuarios.splice(index, 1);
        }
    }

    obtenerPorID(id) {
        return this.usuarios.find((usuario) => usuario.id === id);
    }

    existeUsuario(idUsuario) {
        return this.usuarios.some(usuario => usuario.id === idUsuario);
    }

    validarRol(idUsuario, rolBuscado) {
        return this.usuarios.find((usuario) => usuario.id === idUsuario && usuario.tipo === rolBuscado);
    }
}

