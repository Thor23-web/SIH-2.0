import { Schema, model } from 'mongoose';

const FacultySchema = new Schema({
name: { type: String, required: true },
email: { type: String },
departments: [String],
loadLimit: { type: Number, default: 16 },
preferences: {
mornings: { type: Boolean, default: true },
afternoons: { type: Boolean, default: true }
}
}, { timestamps: true });

export default model('Faculty', FacultySchema);