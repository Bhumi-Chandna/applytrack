import mongoose from 'mongoose';

export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

const schema = new mongoose.Schema(
  {
    company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: 80 },
    role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: 80 },
    status: { type: String, enum: STATUSES, default: 'Applied' },
    deadline: { type: Date, default: null },
    link: { type: String, trim: true, default: '', match: [/^$|^https?:\/\/\S+$/, 'Link must start with http:// or https://'] },
    notes: { type: String, trim: true, default: '', maxlength: 500 },
  },
  { timestamps: true }
);

export default mongoose.model('Application', schema);
