import Booking from "./Booking.js";
import Event from "./Event.js";


Event.hasMany(Booking, {foreignKey: 'event_id', as: 'event', onDelete: 'CASCADE'})
Booking.belongsTo(Event, {foreignKey: 'event_id', as: 'event'})

export default {
    Event,
    Booking
}