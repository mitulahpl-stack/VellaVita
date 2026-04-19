import mongoose, { Schema, models, model, Model } from 'mongoose';

export interface IMedia {
  url: string;
  type: 'image' | 'video';
}

export interface IProduct {
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  media: IMedia[];
  badge?: string;
  description: string;
  category: string;
  longDescription: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  isSoldOut: boolean;
  createdAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  media: [
    {
      url: { type: String, required: true },
      type: { type: String, enum: ['image', 'video'], required: true },
    }
  ],
  badge: { type: String },
  description: { type: String, required: true },
  category: { type: String, required: true },
  longDescription: { type: String, required: true },
  notes: {
    top: { type: String, required: true },
    heart: { type: String, required: true },
    base: { type: String, required: true },
  },
  isSoldOut: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

// Force refresh the model in development to avoid "cached schema" errors
if (process.env.NODE_ENV === 'development') {
  delete (mongoose.models as any).Product;
}

const Product: Model<IProduct> = models.Product || model<IProduct>('Product', ProductSchema);
export default Product;
