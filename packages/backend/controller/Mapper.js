import {PedidosService} from "../services/services/PedidosService.js";
import {ErrorNotFound} from "../validation/errores/ErrorNotFound.js";
import {UsuariosService} from "../services/services/UsuariosService.js";
import {ErrorSchema} from "../validation/errores/ErrorSchema.js";


export class Mapper {

    constructor() {
        if (Mapper.instance) {
            return Mapper.instance;
        }
        Mapper.instance = this;
    }

    schemaOf(body, schema) {
        const resultBody = schema.safeParse(body)
        if(!resultBody.success){
            throw new ErrorSchema(JSON.stringify(resultBody.error.issues));
        }

        return resultBody.data;
    }
}



