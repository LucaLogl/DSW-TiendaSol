import {ErrorSchema} from "../validation/errores/ErrorSchema.js";
import {ErrorNotFound} from "../validation/errores/ErrorNotFound.js";


export function errorHandler(err, req, res, next) {

    res.status(err.status || 502).json({
        error: err.name || "Algo sucedio del lado del servidor",
        message: err.message
    });

}