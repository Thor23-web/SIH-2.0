import { Schema, model } from 'mongoose';

const UserSchema = new Schema({
  email: { type: String, unique: true, index: true, required: true },
  name: { type: String, default: '' },
  role: { type: String, enum: ['admin','faculty','student'], default: 'student', index: true },
  passwordHash: { type: String, required: true }
}, { timestamps: true });

export default model('User', UserSchema);
