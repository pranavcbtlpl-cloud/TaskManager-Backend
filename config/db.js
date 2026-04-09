const mongoose = require("mongoose");
const createSuperAdmin = require("./superAdmin");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/taskmanager");
    console.log("MongoDB Connected ✅");
    await createSuperAdmin(); // Create super admin on startup
  } catch (err) {
    console.log("MongoDB Error ❌", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;