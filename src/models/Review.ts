import mongoose, { Schema, models, model, Model } from 'mongoose';

export interface IReview {
  productId: mongoose.Types.ObjectId;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  adminReply?: string;
  isApproved: boolean;
  createdAt: Date;
}

const ReviewSchema = new Schema<IReview>({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  adminReply: { type: String },
  isApproved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const Review: Model<IReview> = models.Review || model<IReview>('Review', ReviewSchema);
export default Review;
