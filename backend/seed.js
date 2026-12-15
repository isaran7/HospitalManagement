
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import Patient from "./models/Patient.js";
import Doctor from "./models/Doctor.js";
import Appointment from "./models/Appointment.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing demo collections

    await Patient.deleteMany({});
    await Doctor.deleteMany({});
    await Appointment.deleteMany({});

    // Patients

    const patients = await Patient.insertMany([
      {
        name: "Olivia Rhye",
        email: "olivia@gmail.com",
        phone: "9876543210",
        age: 25,
        gender: "Female"
      },
      {
        name: "Phoenix Baker",
        email: "phoenix@gmail.com",
        phone: "9876543211",
        age: 35,
        gender: "Male"
      },
      {
        name: "Lana Steiner",
        email: "lana@gmail.com",
        phone: "9876543212",
        age: 28,
        gender: "Female"
      },
      {
        name: "Demi Wilkinson",
        email: "demi@gmail.com",
        phone: "9876543213",
        age: 42,
        gender: "Female"
      },
      {
        name: "Candice Wu",
        email: "candice@gmail.com",
        phone: "9876543214",
        age: 31,
        gender: "Female"
      }
    ]);

    // Doctors

    const doctors = await Doctor.insertMany([
      {
        name: "Dr. Sharma",
        email: "sharma@hospital.com",
        phone: "9876543220",
        specialization: "Heart Specialist",
        department: "Cardiology",
        experience: 10
      },
      {
        name: "Dr. Patel",
        email: "patel@hospital.com",
        phone: "9876543221",
        specialization: "Brain Specialist",
        department: "Neurology",
        experience: 8
      },
      {
        name: "Dr. Wilson",
        email: "wilson@hospital.com",
        phone: "9876543222",
        specialization: "Bone Specialist",
        department: "Orthopedics",
        experience: 12
      }
    ]);

    // Appointments

    const appointments = [];

    const statuses = [
      "Confirmed",
      "Pending",
      "Completed",
      "Confirmed",
      "Cancelled"
    ];

    for (let i = 0; i < 30; i++) {
      const date = new Date();

      date.setDate(date.getDate() - (i % 7));

      appointments.push({
        patient: patients[i % patients.length]._id,
        doctor: doctors[i % doctors.length]._id,
        date,
        time: "10:00 AM",
        department:
          doctors[i % doctors.length].department,
        status: statuses[i % statuses.length]
      });
    }

    await Appointment.insertMany(appointments);

    console.log("Demo data inserted successfully!");

    process.exit(0);

  } catch (error) {
    console.error("Database seeding failed:", error);

    process.exit(1);
  }
};

seedDatabase();
