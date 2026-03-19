import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'node:dns';

// Force Node to use IPv4 over IPv6 resolving to fix ECONNREFUSED on windows dual stack networks
// dns.setDefaultResultOrder('ipv4first');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/noticeboard';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
