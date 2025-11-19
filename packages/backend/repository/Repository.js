
import {ErrorNotFound} from "../validation/errores/ErrorNotFound.js";

export class Repository {
    constructor() {
        if (new.target === Repository) {
            throw new Error("Repository is an abstract class and cannot be instantiated directly.");
        }
        this.model = null;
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


