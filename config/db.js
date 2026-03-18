const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // MongoDB connect
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // Vercel ke liye process.exit() hatao
    // throw kar do taki calling function handle kare
    throw new Error('Database connection failed');
  }
};

module.exports = connectDB;