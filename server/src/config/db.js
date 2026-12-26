import mongoose from 'mongoose';
import { env } from './env.js';

export const connectDB = async () => {
  if (!env.mongoUri) {
    console.warn('[CREOVA] MONGO_URI missing — skipping MongoDB connection.');
    return;
  }

  try {
    const conn = await mongoose.connect(env.mongoUri, {
      autoIndex: env.nodeEnv !== 'production',
    });
    console.log(`[CREOVA] MongoDB Atlas connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('[CREOVA] MongoDB connection error:', error.message);
    process.exit(1);
  }
};
