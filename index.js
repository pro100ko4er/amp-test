import 'dotenv/config'
import express, { json } from "express";
import api from "./routes/index.js";
import ErrorHandlingMiddleware from './middleware/ErrorHandlingMiddleware.js'
import sequelize from "./db/index.js";
import models from "./models/index.js";

const app = express()


const PORT = process.env.PORT || 3000
app.use(json())
app.use('/api', api)
app.use(ErrorHandlingMiddleware)

const bootstrap = async () => {
    try {
        await sequelize.authenticate()
        await sequelize.sync({alter: true})
        app.listen(PORT, '0.0.0.0', () => console.log("Server start in port " + PORT))
    } catch (error) {
        console.log(error)
    }
}

bootstrap()

