import { Schema, model } from 'mongoose';

const RoomSchema = new Schema({
name: { type: String, required: true, index: true },
capacity: { type: Number, default: 0 },
type: { type: String, enum: ['classroom','lab','seminar','other'], default: 'classroom' }
}, { timestamps: true });

export default model('Room', RoomSchema);