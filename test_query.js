const mongoose = require('mongoose');
const TaskStatus = require('./models/TaskStatus');

async function test() {
    await mongoose.connect('mongodb://127.0.0.1:27017/taskmanager');
    const filter = { $or: [{ project: new mongoose.Types.ObjectId('67cd6b16e0ca14ea34ed8a25') }, { project: null }] };
    const data = await TaskStatus.find(filter);
    console.log('Result:', JSON.stringify(data.map(d => d.name)));
    process.exit(0);
}
test();
