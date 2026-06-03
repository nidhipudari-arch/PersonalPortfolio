const express = require("express");
const app = express();
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB").then(() => {
    console.log("MongoDB Connected");
}).catch((err) => {
    console.log(err);
});

app.get("/", (req, res) => {
    res.send("Backend is working!");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
