import {ErrorNotFound} from "../validation/errores/ErrorNotFound.js";
import { Repository } from "./Repository.js";
import {ProductoModel} from "../domain/Producto.js";

export class ProductosRepository extends Repository {

    constructor() {
        super();
        this.productos; // referencia a la colección genérica
        this.model = ProductoModel; // referencia al modelo de Mongoose
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;

    }

    actualizarStock(productos) {

        if (!productos || productos.length === 0) return Promise.resolve();

        const bulkOps = productos.map(producto => ({
            updateOne: {
                filter: { _id: producto._id },
                update: {
                    $set: {
                        stock: producto.stock,
                        fechaModificacion: new Date()
                    }
                }
            }
        }));

        return this.model.bulkWrite(bulkOps);
    }

}

