import protect from "../middleware/authMiddleware.js";
import express from "express";

import Patient from "../models/Patient.js";
import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";

const router = express.Router();
router.use(protect);
// Dashboard statistics

router.get("/statistics", async (req, res) => {
  try {
    const totalPatients = await Patient.countDocuments();

    const totalDoctors = await Doctor.countDocuments();

    const totalAppointments =
      await Appointment.countDocuments();

    const pendingAppointments =
      await Appointment.countDocuments({
        status: "Pending"
      });

    const completedAppointments =
      await Appointment.countDocuments({
        status: "Completed"
      });

    const today = new Date();

    const start = new Date(today);
    start.setHours(0, 0, 0, 0);

    const end = new Date(today);
    end.setHours(23, 59, 59, 999);

    const todayAppointments =
      await Appointment.countDocuments({
        date: {
          $gte: start,
          $lte: end
        }
      });

    res.json({
      totalPatients,
      totalDoctors,
      totalAppointments,
      pendingAppointments,
      completedAppointments,
      todayAppointments
    });

  } catch (error) {
    res.status(500).json({
      message: "Dashboard statistics error",
      error: error.message
    });
  }
});

// Recent appointments

router.get("/appointments", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "name email")
      .populate("doctor", "name specialization")
      .sort({ date: -1, createdAt: -1 })
      .limit(10);

    res.json(appointments);

  } catch (error) {
    res.status(500).json({
      message: "Appointment loading failed",
      error: error.message
    });
  }
});

// Appointment chart data

router.get("/appointment-chart", async (req, res) => {
  try {
    const result = await Appointment.aggregate([
      {
        $group: {
          _id: {
            $dayOfWeek: "$date"
          },
          count: {
            $sum: 1
          }
        }
      },
      {
        $sort: {
          _id: 1
        }
      }
    ]);

    const days = [
      "Sun", "Mon", "Tue", "Wed",
      "Thu", "Fri", "Sat"
    ];

    const chartData = days.map((day, index) => ({
      day,
      appointments:
        result.find(item => item._id === index + 1)?.count || 0
    }));

    res.json(chartData);

  } catch (error) {
    res.status(500).json({
      message: "Chart loading failed",
      error: error.message
    });
  }
});

export default router;
