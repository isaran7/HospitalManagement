
import express from "express";
import bcrypt from "bcryptjs";

import Patient from "../models/Patient.js";
import Appointment from "../models/Appointment.js";

import protect from "../middleware/authMiddleware.js";
import patientAuth from "../middleware/patientAuth.js";
const generatePatientId = async () => {
  let patientId;
  let existingPatient;

  do {
    const number = Math.floor(1000 + Math.random() * 9000);

    patientId = `PT${number}`;

    existingPatient = await Patient.findOne({ patientId });

  } while (existingPatient);

  return patientId;
};
const router = express.Router();

// MANAGEMENT: Create patient account
router.post("/create", protect, async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      age,
      gender,
      address
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    const existingPatient = await Patient.findOne({
      email: email.toLowerCase()
    });

    if (existingPatient) {
      return res.status(400).json({
        message: "Patient already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const patientId = await generatePatientId();

const patient = await Patient.create({
  patientId,
  name,
  email: email.toLowerCase(),
  password: hashedPassword,
  phone,
  age,
  gender,
  address
});

    res.status(201).json({
      message: "Patient account created successfully",
      patient: {
  id: patient._id,
  patientId: patient.patientId,
  name: patient.name,
  email: patient.email
}
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// PATIENT: View own appointments
router.get("/my-appointments", patientAuth, async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patient: req.patient.id
    })
      .populate("doctor", "name specialization")
      .sort({ date: -1 });

    res.status(200).json(appointments);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
 
 // GET PATIENT PROFILE
router.get("/profile", patientAuth, async (req, res) => {
  try {
    const patient = await Patient.findById(req.patient.id)
      .select("-password");

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

export default router;
