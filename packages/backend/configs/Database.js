import mongoose from "mongoose";

export class MongoDBClient{

    constructor() {
    }

    static instance() {
        this._singleton ||= new this();
        return this._singleton;
    }

     connect(){
        mongoose.connect(`${process.env.MONGODB_URI}/${process.env.MONGODB_DB_NAME}`)
            .then(conexion => {
                console.log(`MongoDB se conecto exitosamente: ${conexion.connection.host}`);
            })
        .catch(error => {
            console.error("Error al conectar a MongoDB:", error);
            process.exit(1);
        });
    }
}
