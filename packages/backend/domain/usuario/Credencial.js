import mongoose from 'mongoose';
const { Schema } = mongoose;

export class Credencial {

    constructor({ email, password, usuario }) {
        this.email = email;
        this.password = password;
        this.usuario = usuario;
    }

    static obtenerCredencial({ email, password, usuario }) {
        return new Credencial({ email, password, usuario });
    }

}

export const schemaCredencial = new Schema({
    email: { type: String, required: true },
    password: { type: String, required: true },
    usuario: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true }
});

schemaCredencial.loadClass(Credencial);

export const CredencialModel = mongoose.model('Credencial', schemaCredencial);
