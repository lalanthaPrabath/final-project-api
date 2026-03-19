import mongoose, { Schema, Document } from 'mongoose';

export interface INotice extends Document {
  title: string;
  content: string;
  category: mongoose.Types.ObjectId;
  isPinned: boolean;
  publishDate: Date;
  expiryDate: Date;
  status: 'draft' | 'published' | 'expired';
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const NoticeSchema: Schema = new Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  isPinned: { type: Boolean, default: false },
  publishDate: { type: Date, default: Date.now },
  expiryDate: { type: Date, required: true },
  status: { type: String, enum: ['draft', 'published', 'expired'], default: 'published' },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

// Index for keyword search
NoticeSchema.index({ title: 'text', content: 'text' });

export default mongoose.model<INotice>('Notice', NoticeSchema);
