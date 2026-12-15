
import Patient from "../models/Patient.js";
import Doctor from "../models/Doctor.js";
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

const router = express.Router();

// Admin Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase()
    });

    if (!admin) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
});


// Admin Registration
router.post("/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      setupKey
    } = req.body;

    if (!name || !email || !password || !setupKey) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (setupKey !== process.env.ADMIN_SIGNUP_KEY) {
      return res.status(403).json({
        message: "Invalid admin setup key"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters"
      });
    }

    const existingAdmin = await Admin.findOne({
      email: email.toLowerCase()
    });

    if (existingAdmin) {
      return res.status(409).json({
        message: "Account already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    res.status(201).json({
      message: "Account created successfully",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message
    });
  }
});

// Patient Login
router.post("/patient/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const patient = await Patient.findOne({
      email: email.toLowerCase()
    }).select("+password");

    if (!patient || !patient.password) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      patient.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { id: patient._id, role: "patient" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Patient login successful",
      token,
      user: {
        id: patient._id,
        name: patient.name,
        email: patient.email,
        role: "patient"
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Patient login failed"
    });
  }
});

// Doctor Login
router.post("/doctor/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const doctor = await Doctor.findOne({
      email: email.toLowerCase()
    }).select("+password");

    if (!doctor || !doctor.password) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      doctor.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { id: doctor._id, role: "doctor" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Doctor login successful",
      token,
      user: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        role: "doctor"
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Doctor login failed"
    });
  }
});
export default router;