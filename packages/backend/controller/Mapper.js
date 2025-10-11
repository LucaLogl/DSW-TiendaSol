import {ErrorSchema} from "../validation/errores/ErrorSchema.js";

export class Mapper {

    constructor() {}

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    schemaOf(body, schema) {
        const resultBody = schema.safeParse(body)
        if(!resultBody.success){
            throw new ErrorSchema(JSON.stringify(resultBody.error.issues));
        }

        return resultBody.data;
    }
}



