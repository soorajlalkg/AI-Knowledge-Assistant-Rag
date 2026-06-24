import mongoose from 'mongoose';
import config from '../config';

export const connectMongoDB = async () => {
  mongoose.connection.on('connected', () => {
    console.log('MongoDB connected');
  });

  mongoose.connection.on('error', (error) => {
    console.error('MongoDB error:', error);
  });

  mongoose.connection.on('disconnected', () => {
    console.log('MongoDB disconnected');
  });

  try {
    await mongoose.connect(config.MONGO_URI);
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};
