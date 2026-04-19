import { Connection } from 'mongoose';

declare global {
  var mongoose: any; // This is a bit loose but works for the caching pattern
}
