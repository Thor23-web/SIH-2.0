import { Schema, model } from 'mongoose';

const ReviewSchema = new Schema({
timetableName: { type: String, required: true },
owner: { type: String, required: true },
status: { type: String, enum: ['Draft','In Review','Approved','Published'], default: 'Draft' },
comments: { type: String, default: '' },
date: { type: Date, default: Date.now }
}, { timestamps: true });

export default model('Review', ReviewSchema);