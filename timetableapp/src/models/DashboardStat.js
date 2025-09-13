import { Schema, model } from 'mongoose';

const DashboardStatSchema = new Schema({
room_utilization: { type: Number, default: 0 },
pending_approvals: { type: Number, default: 0 },
generated_options: { type: Number, default: 0 }
}, { timestamps: true });

export default model('DashboardStat', DashboardStatSchema);