import express from "express"
import apiBooking from "./booking.js"

const api = express()

api.use('/bookings', apiBooking)



export default api