import mongoose, { Schema, models, model, Model } from 'mongoose';

export interface IInquiry {
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'archived';
  createdAt: Date;
}

const InquirySchema = new Schema<IInquiry>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['new', 'read', 'archived'], 
    default: 'new' 
  },
  createdAt: { type: Date, default: Date.now },
});

const Inquiry: Model<IInquiry> = models.Inquiry || model<IInquiry>('Inquiry', InquirySchema);
export default Inquiry;
