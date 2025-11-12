import express from "express";
import dotenv from "dotenv";
import routes from "./routes/Routes.js"
import {errorHandler} from "./middlewares/ErrorHandler.js";
import {MongoDBClient} from "./configs/Database.js";
import cors from 'cors';


if (process.env.NODE_ENV !== "production") {
    dotenv.config({ path: ".env.dev" });
} else {
    dotenv.config();
}

console.log(`Environment: ${process.env.NODE_ENV}`);

const PORT = process.env.PORT;
const app = express();

const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") || [];

app.use(
    cors({
        origin: function (origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
            } else {
                console.warn(`CORS bloqueado: ${origin}`);
                callback(new Error("Not allowed by CORS"));
            }
        },
        credentials: true,
    })
);


app.use(express.json());

routes.forEach(route => {
    app.use(route);
});


app.use(errorHandler);


app.listen(PORT, () => {
    console.log(`Listening on ${PORT}`);
});

MongoDBClient.instance().connect();

