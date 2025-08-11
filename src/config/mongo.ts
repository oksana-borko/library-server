import mongoose from 'mongoose';

let isConnected = false;

export const connectMongo = async () => {
    if (isConnected) return;

    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error('MONGO_URI is not set');

    try {
        await mongoose.connect(uri);
        isConnected = true;
        console.log('MongoDB connected');
    } catch (err) {
        console.error('MongoDB connection failed:', (err as Error).message);
        throw err;
    }
};
