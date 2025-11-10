import { DataTypes } from 'sequelize'
import sequelize from '../db/index.js'


const Event = sequelize.define(
    'Event',
    {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        total_seats: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }
)


export default Event