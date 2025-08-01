const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const Data = require('../models/Data');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})

const importData = async () => {
    const jsonData = JSON.parse(fs.readFileSync('jsonData.json', 'utf-8'));

    try {
        await Data.deleteMany();
        await Data.insertMany(jsonData);
        console.log("Data Imported Successfully!");
        process.exit();
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

importData();