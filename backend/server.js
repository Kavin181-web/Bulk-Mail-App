const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((err) => {
        console.log("FULL ERROR:");
        console.log(err);
    });

const emailRoutes = require("./routes/emailRoutes");

app.use("/api/email", emailRoutes);

app.get("/", (req, res) => {
    res.send("Bulk Mail Backend Running");
});

app.listen(process.env.PORT, () => {
    console.log(`Server Running on Port ${process.env.PORT}`);
});