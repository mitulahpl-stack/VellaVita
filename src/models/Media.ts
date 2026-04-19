import mongoose, { Schema, models, model, Model } from 'mongoose';

export interface IMedia {
  name: string;
  url: string;
  type: string;
  size: number;
  createdAt: Date;
}

const MediaSchema = new Schema<IMedia>({
  name: { type: String, required: true },
  url: { type: String, required: true },
  type: { type: String, required: true },
  size: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Media: Model<IMedia> = models.Media || model<IMedia>('Media', MediaSchema);
export default Media;
