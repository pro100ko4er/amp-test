import { Transaction } from "sequelize";
import ApiError from "../error/ApiError.js";
import Booking from "../models/Booking.js";
import Event from "../models/Event.js";
import sequelize from "../db/index.js";

export default class BookingService {
    static async Reserve(event_id, user_id) {
       return await sequelize.transaction(
    { isolationLevel: Transaction.ISOLATION_LEVELS.REPEATABLE_READ },
    async (t) => {
      
      const event = await Event.findByPk(event_id, { transaction: t });
      if (!event) {
        throw ApiError.BadRequest('Событие не найдено');
      }

     
      const currentBookings = await Booking.count({
        where: { event_id },
        transaction: t,
        lock: t.LOCK.UPDATE,  
      });

      if (currentBookings >= event.total_seats) {
        throw ApiError.BadRequest('Нет свободных мест');
      }

     
      const existing = await Booking.findOne({
        where: { event_id, user_id },
        transaction: t,
      });
      if (existing) {
        throw ApiError.BadRequest('Пользователь уже забронировал место');
      }

      
      const booking = await Booking.create(
        { event_id, user_id, },
        { transaction: t }
      );

      return booking;
    }
  );
    }
}