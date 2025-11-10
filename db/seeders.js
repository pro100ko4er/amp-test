import Event from "../models/Event.js";

export async function seedEvents() {
  try {
    const eventsData = [
      { name: 'Концерт Imagine Dragons', total_seats: 100 },
      { name: 'Лекция по нейросетям', total_seats: 50 },
      { name: 'Кинопоказ «Интерстеллар»', total_seats: 80 },
      { name: 'Stand-up вечер', total_seats: 60 },
      { name: 'Хакатон по веб-разработке', total_seats: 120 },
    ];

    await Event.bulkCreate(eventsData);
    console.log('События успешно добавлены в базу данных');
    process.exit(0);
  } catch (error) {
    console.error('Ошибка при добавлении событий:', error);
    process.exit(1);
  }
}
