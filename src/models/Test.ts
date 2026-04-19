import mongoose, { Schema, models, model, Model } from 'mongoose';

export interface ITest {
  title: string;
  description?: string;
  status: 'pending' | 'completed';
  createdAt: Date;
}

const TestSchema = new Schema<ITest>({
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

const Test: Model<ITest> = models.Test || model<ITest>('Test', TestSchema);
export default Test;
