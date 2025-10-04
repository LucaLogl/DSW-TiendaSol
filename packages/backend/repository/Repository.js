import mongoose from 'mongoose';
const { Schema } = mongoose;
import {Types} from "mongoose";
import {ErrorNotFound} from "../validation/errores/ErrorNotFound.js";

export class Repository {
    constructor() {
        if (new.target === Repository) {
            throw new Error("Repository is an abstract class and cannot be instantiated directly.");
        }
        //this.items = []; // colección genérica
        this.model = null; // referencia al modelo de Mongoose
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }


    agregar(entity) {
        const entityModel = new this.model(entity);
        return entityModel.save();
    }

    actualizar(model) {
        return model.save();
    }

    /*
    eliminar(id) {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            throw new Error(`No se encontró entidad con id ${id}`);
        }
        this.items.splice(index, 1);
    }
    */
    eliminar(id) {
        return this.model.findByIdAndDelete(id)
            .then(result => {
                if (!result) throw new ErrorNotFound("No se encontró entidad con id " + id);
                return result;
            });
    }


    obtenerPorID(id) {
        return this.model.findById(id)
            .then(result => {
                if (!result) throw new ErrorNotFound("No se encontró entidad con id " + id);
                return result;
            });
    }

    obtenerTodos() {
        return this.model.find();
    }

    existe(id) {
        return this.model.exists({_id: id })
            .then(result => !!result)
            .catch(() => false);
    }
}


