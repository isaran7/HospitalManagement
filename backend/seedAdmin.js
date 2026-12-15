
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import Admin from "./models/Admin.js";
import connectDB from "./config/db.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB();

    const email = "admin@hospital.com";

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      console.log("Admin account already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(
      "Admin@123",
      10
    );

    await Admin.create({
      name: "Hospital Admin",
      email,
      password: hashedPassword
    });

    console.log("Admin account created successfully");

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();
