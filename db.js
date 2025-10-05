const mongoose = require('mongoose');

// Use your actual connection string here
const mongoURI = "mongodb+srv://diginori_user:Diginori123@diginori.eoubkmp.mongodb.net/?retryWrites=true&w=majority&appName=diginori";

// Recommended: Remove deprecated options. Simply call mongoose.connect with the URI.
const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI); // Modern drivers require no additional options
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;
