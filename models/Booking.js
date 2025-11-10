import { DataTypes } from 'sequelize'
import sequelize from '../db/index.js'


const Booking = sequelize.define(
    'Booking',
    {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true
        },
        event_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        user_id: {
            type: DataTypes.STRING(255),
            allowNull: false
        }
    }
)


export default Booking