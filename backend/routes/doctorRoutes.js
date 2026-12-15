
import express from "express";

import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";
import doctorAuth from "../middleware/doctorAuth.js";

const router = express.Router();

// 1. GET DOCTOR PROFILE
router.get("/profile", doctorAuth, async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.doctor.id)
      .select("-password");

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found"
      });
    }

    res.status(200).json(doctor);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// 2. GET DOCTOR APPOINTMENTS
router.get("/appointments", doctorAuth, async (req, res) => {
  try {
    const appointments = await Appointment.find({
      doctor: req.doctor.id
    })
      .populate("patient", "name email phone age gender")
      .sort({ date: -1 });

    res.status(200).json(appointments);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// 3. UPDATE APPOINTMENT STATUS
router.patch("/appointments/:id/status", doctorAuth, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Completed",
      "Cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid appointment status"
      });
    }

    const appointment = await Appointment.findOne({
      _id: req.params.id,
      doctor: req.doctor.id
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found"
      });
    }

    appointment.status = status;

    await appointment.save();

    res.status(200).json({
      message: "Appointment status updated successfully",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

export default router;
