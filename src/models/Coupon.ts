import mongoose, { Schema, models, model, Model } from 'mongoose';

export interface ICoupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  expiryDate?: Date;
  isActive: boolean;
  usageLimit?: number;
  usageCount: number;
  createdAt: Date;
}

const CouponSchema = new Schema<ICoupon>({
  code: { type: String, required: true, unique: true, uppercase: true, trim: true },
  type: { type: String, enum: ['percentage', 'fixed'], required: true },
  value: { type: Number, required: true },
  expiryDate: { type: Date },
  isActive: { type: Boolean, default: true },
  usageLimit: { type: Number },
  usageCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

const Coupon: Model<ICoupon> = models.Coupon || model<ICoupon>('Coupon', CouponSchema);
export default Coupon;
