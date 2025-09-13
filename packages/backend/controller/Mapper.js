import {PedidosService} from "../services/PedidosService";
import {ErrorNotFound} from "../validation/errores/ErrorNotFound";
import {UsuariosService} from "../services/UsuariosService";
import {ErrorSchema} from "../validation/errores/ErrorSchema";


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



