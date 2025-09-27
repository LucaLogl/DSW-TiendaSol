import mongoose from "mongoose";

export class Repository {
    constructor() {
        if (new.target === Repository) {
            throw new Error("Repository is an abstract class and cannot be instantiated directly.");
        }
        this.items = []; // colección genérica
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    agregar(entity) {
        this.items.push(entity);
    }

    /*
    agregar(entityModel) {
        return entityModel.save().then(result => result);
    }

    */

    eliminar(id) {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            throw new Error(`No se encontró entidad con id ${id}`);
        }
        this.items.splice(index, 1);
    }

    obtenerPorID(id) {
        return this.items.find(item => item.id === id);
    }

    existe(id) {
        return this.items.some(item => item.id === id);
    }
}


