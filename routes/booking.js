import express from "express"
import BookingController from "../controllers/BookingController.js"
import { body } from "express-validator"

const apiBooking = express()

apiBooking.post('/reserve', body('event_id').exists().withMessage("Поле event_id не должно быть пустым!"), body('user_id').exists().withMessage("Поле user_id не должно быть пустым!"), BookingController.Reserve)



export default apiBooking