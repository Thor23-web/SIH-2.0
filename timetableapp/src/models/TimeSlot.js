import { Schema, model } from 'mongoose';

const TimeSlotSchema = new Schema({
start: { type: String, required: true },
end: { type: String, required: true },
shift: { type: String, default: 'day' },
activeDays: [{ type: String, enum: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], default: [] }]
}, { timestamps: true });

export default model('TimeSlot', TimeSlotSchema);