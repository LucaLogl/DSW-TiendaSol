import express from "express";
import dotenv from "dotenv";
import routes from "./routes/Routes.js"

// Load the appropriate .env file based on NODE_ENV
const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development';
dotenv.config({ path: envFile });

console.log(`Environment: ${process.env.NODE_ENV}`);
console.log(`API Base URL: ${process.env.API_BASE_URL}`);

const PORT = process.env.PORT;
routes.forEach(route => {route.listen(PORT,
    () =>
        console.log(`Listening on ${PORT}`)
)});





