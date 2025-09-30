import mongoose from "mongoose";

export class MongoDBClient{
    static connect(){
        mongoose.connect(`${process.env.MONGODB_URI}/${process.env.MONGODB_DB_NAME}?authSource=admin`)
            .then(conexion => {
                console.log(`MongoDB se conecto exitosamente: ${conexion.connection.host}`);
            })
        .catch(error => {
            console.error("Error al conectar a MongoDB:", error);
            process.exit(1);
        });
    }
}
