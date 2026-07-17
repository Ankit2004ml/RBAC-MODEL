const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const connection = await mongoose.connect("mongodb+srv://ankit:8172@cluster0.atajabz.mongodb.net/rbacmodels");

    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;