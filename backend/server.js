import authRoutes from "./routes/authRoutes.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import patientRoutes from "./routes/patientRoutes.js";
import connectDB from "./config/db.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import managementRoutes from "./routes/managementRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
dotenv.config();

const app = express();

// Middleware

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());
app.use("/api/patients", patientRoutes);
// Home route

app.get("/", (req, res) => {
  res.send("Hospital Management System API Running");
});

// Dashboard API
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/management", managementRoutes);
app.use("/api/doctors", doctorRoutes);
// Start server

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(
      `Server running on http://localhost:${PORT}`
    );
  });
};

startServer();
