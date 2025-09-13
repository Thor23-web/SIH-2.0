// src/scripts/seed-timeslots.js
import 'dotenv/config';
import connectDB from '../config/db.js';
import TimeSlot from '../models/TimeSlot.js';

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);

    await TimeSlot.deleteMany({});

    const defs = [
      ['08:00','08:50'],['09:00','09:50'],['10:00','10:50'],['11:00','11:50'],['12:00','12:50'],
      ['13:00','13:50'],['14:00','14:50'],['15:00','15:50'],['16:00','16:50'],['17:00','17:50']
    ].map(([start,end]) => ({ start, end, activeDays: ['Mon','Tue','Wed','Thu','Fri'] }));

    await TimeSlot.insertMany(defs);
    console.log('✅ Seeded 10 time slots');

    process.exit(0);
  } catch (err) {
    console.error('❌ Failed to seed time slots:', err);
    process.exit(1);
  }
})();
