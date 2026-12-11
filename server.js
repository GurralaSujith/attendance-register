const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { errorHandler } = require("./middleware/errorMiddleware");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("Attendance Register API is running");
});

// Routes
const userRoutes = require("./routers/userRoutes");
app.use("/api/users", userRoutes);

const authRoutes = require("./routers/authRoutes");
app.use("/api/auth", authRoutes);

const testRoutes = require("./routers/testRoutes");
app.use("/api/test", testRoutes);

const sessionRoutes = require("./routers/sessionRoutes");
app.use("/api/sessions", sessionRoutes);

const attendanceRoutes = require("./routers/attendanceRoutes");
app.use("/api/attendance", attendanceRoutes);

// Error handling middleware (must be after all routes)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
