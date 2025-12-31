const cors = require("cors");

require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");


const app = express();

// Connect to MongoDB
connectDB();
app.use(cors());

app.use(express.json());

const authRoutes = require("./routes/authroutes");

app.use("/api/auth", authRoutes);

const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

const courseRoutes = require("./routes/courseRoutes");
app.use("/api/courses", courseRoutes);



app.get("/", (req, res) => {
  res.send("LearnEase Pro API running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
