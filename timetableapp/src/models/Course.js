import { Schema, model } from 'mongoose';

const CourseSchema = new Schema({
code: { type: String, required: true, index: true },
name: { type: String, required: true, index: true },
program: { type: String, required: true },
semester: { type: String, required: true },
periodsPerWeek: { type: Number, required: true },
meetingLengthMin: { type: Number, required: true },
type: { type: String, enum: ['lecture','lab','seminar','tutorial','other'], default: 'lecture' },
batches: [{ type: Schema.Types.ObjectId, ref: 'Batch' }],
eligibleFaculty: [{ type: Schema.Types.ObjectId, ref: 'Faculty' }]
}, { timestamps: true });

export default model('Course', CourseSchema);