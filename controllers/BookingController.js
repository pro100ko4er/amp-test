import { validationResult } from "express-validator"
import BookingService from "../services/BookingService.js"
import ApiError from "../error/ApiError.js"

export default class BookingController {
    static async Reserve(req, res, next) {
        try {
            const errors = validationResult(req)
            if(!errors.isEmpty()) {
                return next(ApiError.BadRequest("Проверьте правильность заполнения полей!", errors.mapped()))
            }
            const {event_id, user_id} = req.body
            const data = await BookingService.Reserve(event_id, user_id)
            return res.status(200).json(data)
        } catch (error) {
            return next(error)
        }
    }
}