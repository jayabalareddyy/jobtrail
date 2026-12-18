import mongoose from 'mongoose';

export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

const schema = new mongoose.Schema(
  {
    company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: 100 },
    role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: 100 },
    status: { type: String, enum: STATUSES, default: 'Applied' },
    appliedOn: { type: Date, default: Date.now },
    notes: { type: String, trim: true, maxlength: 500, default: '' },
    jobUrl: {
      type: String,
      trim: true,
      match: [
        /^(|https?:\/\/.+)$/i,
        'Job URL must start with http:// or https://',
      ],
      default: '',
    },
  },
  { timestamps: true },
);

export default mongoose.model('Application', schema);
