import mongoose from 'mongoose';

// Use a default local MongoDB URI if not defined in environment
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

// Avoid throwing errors for development
console.log('Using MongoDB URI:', MONGODB_URI);

// Type declaration for global mongoose cache
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Create or get the cached connection
const globalWithMongoose = global as unknown as {
  mongoose: MongooseCache | undefined;
};

let cached: MongooseCache = globalWithMongoose.mongoose || {
  conn: null,
  promise: null,
};

if (!globalWithMongoose.mongoose) {
  globalWithMongoose.mongoose = cached;
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongooseInstance) => mongooseInstance);
  }
  
  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;