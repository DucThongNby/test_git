const mongoose = require("mongoose");

const dbConnect = async () => {
    try {
        console.log("MONGO_URI:", process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB Atlas!");
    } catch (err) {
        console.error("Unable to connect to MongoDB Atlas!");
        console.error(err);
    }
};

module.exports = dbConnect;
