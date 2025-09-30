import express from "express";
import dotenv from "dotenv";
import routes from "./routes/Routes.js"
import {errorHandler} from "./middlewares/ErrorHandler.js";
import {MongoDBClient} from "./configs/Database.js";

// Load the appropriate .env file based on NODE_ENV
const envFile = process.env.NODE_ENV === 'production' ? 'packages/backend/.env.prod' : 'packages/backend/.env.dev';
dotenv.config({ path: envFile });

console.log(`Environment: ${process.env.NODE_ENV}`);

const PORT = process.env.PORT;
const app = express();

app.use(express.json());

routes.forEach(route => {
    app.use(route);
});

//Health check
app.get("/health-check", (req, res) => {
    res.status(200).send("OK");
});

app.use(errorHandler);


app.listen(PORT, () => {
    console.log(`Listening on ${PORT}`);
});

MongoDBClient.connect();

