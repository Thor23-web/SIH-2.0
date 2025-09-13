import { Schema, model } from 'mongoose';

const TimetableOptionSchema = new Schema({
  label: { type: String, required: true },
  score: { type: Number, default: 0 },
  instructorSatisfaction: { type: Number, default: 0 },
  roomUtilization: { type: Number, default: 0 },
  studentPreference: { type: Number, default: 0 },
  notes: [String]
}, { timestamps: true });

export default model('TimetableOption', TimetableOptionSchema);
