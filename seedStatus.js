const mongoose = require("mongoose");
const TaskStatus = require("./models/TaskStatus");
require("dotenv").config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/taskmanager";

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    const defaults = ["Complete", "Incomplete", "Pending"];
    for (const name of defaults) {
      const exists = await TaskStatus.findOne({ name, companyId: null });
      if (!exists) {
        await TaskStatus.create({ name, status: "Active", companyId: null });
        console.log(`Created global status: ${name}`);
      } else {
        console.log(`Global status already exists: ${name}`);
      }
    }

    console.log("Seeding complete");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
}

seed();
