import mongoose, { Schema, models, model, Model } from 'mongoose';

export interface ITestimonial {
  name: string;
  role?: string;
  image?: string;
  content: string;
  rating: number;
  order: number;
  isActive: boolean;
  createdAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>({
  name: { type: String, required: true },
  role: { type: String },
  image: { type: String },
  content: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

const Testimonial: Model<ITestimonial> = models.Testimonial || model<ITestimonial>('Testimonial', TestimonialSchema);
export default Testimonial;
