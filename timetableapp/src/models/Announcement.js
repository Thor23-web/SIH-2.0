
import { Schema, model } from 'mongoose';

const AnnouncementSchema = new Schema({
text: { type: String, required: true },
audiences: [{ type: String, enum: ['students','faculty','all'], default: 'all' }]
}, { timestamps: true });

export default model('Announcement', AnnouncementSchema);