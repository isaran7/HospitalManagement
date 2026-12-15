
import express from "express";
import bcrypt from "bcryptjs";

import Admin from "../models/Admin.js";
import Patient from "../models/Patient.js";
import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// 1. GET MANAGEMENT PROFILE
router.get("/profile", protect, async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.id).select("-password");

    if (!admin) {
      return res.status(404).json({ message: "Management account not found" });
    }

    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. UPDATE MANAGEMENT PROFILE
router.put("/profile", protect, async (req, res) => {
  try {
    const { name, email, currentPassword, newPassword } = req.body;

    const admin = await Admin.findById(req.admin.id);

    if (!admin) {
      return res.status(404).json({ message: "Management account not found" });
    }

    if (name) admin.name = name;

    if (email) {
      const normalizedEmail = email.toLowerCase();

      const existingAdmin = await Admin.findOne({
        email: normalizedEmail,
        _id: { $ne: admin._id }
      });

      if (existingAdmin) {
        return res.status(400).json({ message: "Email already in use" });
      }

      admin.email = normalizedEmail;
    }

    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({
          message: "Enter your current password"
        });
      }

      const isMatch = await bcrypt.compare(currentPassword, admin.password);

      if (!isMatch) {
        return res.status(400).json({
          message: "Current password is incorrect"
        });
      }

      admin.password = await bcrypt.hash(newPassword, 10);
    }

    await admin.save();

    res.status(200).json({
      message: "Profile updated successfully",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. GET PATIENT LIST
router.get("/patients", protect, async (req, res) => {
  try {
    const patients = await Patient.find().select("name email phone");

    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 4. GET DOCTOR LIST
router.get("/doctors", protect, async (req, res) => {
  try {
    const doctors = await Doctor.find().select("name email specialization");

    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// 4A. CREATE DOCTOR ACCOUNT
router.post("/doctors/create", protect, async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      specialization,
      department,
      experience
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingDoctor = await Doctor.findOne({
      email: normalizedEmail
    });

    if (existingDoctor) {
      return res.status(400).json({
        message: "Doctor account already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = await Doctor.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      phone,
      specialization,
      department,
      experience
    });

    res.status(201).json({
      message: "Doctor account created successfully",
      doctor: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        specialization: doctor.specialization,
        department: doctor.department
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// 5. CREATE APPOINTMENT
router.post("/appointments", protect, async (req, res) => {
  try {
    const { patient, doctor, date, time, department } = req.body;

    if (!patient || !doctor || !date || !time || !department) {
      return res.status(400).json({
        message: "Please fill in all appointment details"
      });
    }

    const patientExists = await Patient.findById(patient);
    const doctorExists = await Doctor.findById(doctor);

    if (!patientExists || !doctorExists) {
      return res.status(404).json({
        message: "Patient or doctor not found"
      });
    }

    const appointment = await Appointment.create({
      patient,
      doctor,
      date,
      time,
      department,
      createdBy: req.admin.id
    });

    res.status(201).json({
      message: "Appointment created successfully",
      appointment
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 6. GET APPOINTMENTS CREATED BY THIS MANAGEMENT ACCOUNT
router.get("/appointments", protect, async (req, res) => {
  try {
    const appointments = await Appointment.find({
      createdBy: req.admin.id
    })
      .populate("patient", "name email phone")
      .populate("doctor", "name email specialization")
      .sort({ date: -1 });

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 7. UPDATE APPOINTMENT STATUS
router.patch("/appointments/:id/status", protect, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Completed",
      "Cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid appointment status" });
    }

    const appointment = await Appointment.findOne({
      _id: req.params.id,
      createdBy: req.admin.id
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
    res.status(500).json({ message: error.message });
  }
});

export default router;
