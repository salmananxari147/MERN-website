const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load env vars
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 🔥 MongoDB Connection (Tumhara version - FIXED)
let isConnected = false;

const connectDB = async () => {
    if (isConnected) {
        console.log("Mongo already connected");
        return;
    }

    try {
        const conn = await mongoose.connect(process.env.MONGO_URI); // ✅ clean (no old options)
        isConnected = true;
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('MongoDB Error:', error.message);
        throw new Error('Database connection failed');
    }
};

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));

// Static uploads
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Test route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'API is running' });
});

const PORT = process.env.PORT || 5000;

// 🔥 Server start (pehle DB connect hoga)
const startServer = async () => {
    try {
        await connectDB(); // ✅ yaha connect
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to connect DB', error);
        process.exit(1);
    }
};

startServer();