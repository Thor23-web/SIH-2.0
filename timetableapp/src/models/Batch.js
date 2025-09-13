import { Schema, model } from 'mongoose';

const BatchSchema = new Schema({
name: { type: String, required: true, index: true },
program: { type: String, required: true },
semester: { type: String, required: true }
}, { timestamps: true });

export default model('Batch', BatchSchema);