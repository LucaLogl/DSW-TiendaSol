import express from "express";
import dotenv from "dotenv";
import routes from "./routes/Routes.js"
import {errorHandler} from "./middlewares/ErrorHandler.js";
import {MongoDBClient} from "./configs/Database.js";
import cors from 'cors';


// Load the appropriate .env file based on NODE_ENV
const envFile = process.env.NODE_ENV === 'production' ? 'packages/backend/.env.prod' : 'packages/backend/.env.dev';
dotenv.config({ path: envFile });

console.log(`Environment: ${process.env.NODE_ENV}`);

const PORT = process.env.PORT;
const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));

app.use(express.json());

routes.forEach(route => {
    app.use(route);
});


app.use(errorHandler);


app.listen(PORT, () => {
    console.log(`Listening on ${PORT}`);
});

MongoDBClient.instance().connect();

