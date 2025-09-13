import { Schema, model } from 'mongoose';

const TimetableSchema = new Schema({
day: { type: String, enum: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], required: true },
course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
room: { type: Schema.Types.ObjectId, ref: 'Room', required: true },
timeslot: { type: Schema.Types.ObjectId, ref: 'TimeSlot', required: true },
faculty: { type: Schema.Types.ObjectId, ref: 'Faculty' },
batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
owner: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default model('Timetable', TimetableSchema);