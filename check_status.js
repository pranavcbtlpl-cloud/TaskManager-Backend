const mongoose = require("mongoose");
const TaskStatus = require("./models/TaskStatus");
require("dotenv").config();

async function check() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    const count = await TaskStatus.countDocuments();
    const all = await TaskStatus.find().lean();
    console.log(`Total statuses: ${count}`);
    console.log(JSON.stringify(all, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
check();
