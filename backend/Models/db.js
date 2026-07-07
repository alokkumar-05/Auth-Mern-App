const mongoose = require('mongoose');

const mongo_Url = process.env.MONGO_URI;

mongoose.connect(mongo_Url).then(() => {
    console.log("Connected to MongoDB");
}).catch((error) => {
    console.error("Failed to Connect to Mongo DB", error);
});

