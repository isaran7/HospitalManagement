
import mongoose from "mongoose";

const generatePatientId = async (collection) => {
  let patientId;
  let existingPatient;

  do {
    const number = Math.floor(1000 + Math.random() * 9000);
    patientId = `PT${number}`;

    existingPatient = await collection.findOne({ patientId });
  } while (existingPatient);

  return patientId;
};

const updatePatientIds = async () => {
  try {
    await mongoose.connect(
      "mongodb://127.0.0.1:27017/hospital_management"
    );

    console.log("MongoDB connected");

    const collection = mongoose.connection.collection("patients");

    const patients = await collection.find({
      $or: [
        { patientId: { $exists: false } },
        { patientId: null },
        { patientId: "" }
      ]
    }).toArray();

    console.log("Patients without ID:", patients.length);

    for (const patient of patients) {
      const patientId = await generatePatientId(collection);

      await collection.updateOne(
        { _id: patient._id },
        { $set: { patientId } }
      );

      console.log(
        `${patient.name} received Patient ID: ${patientId}`
      );
    }

    console.log("Patient ID update completed!");

  } catch (error) {
    console.error("Error:", error);
  } finally {
    await mongoose.disconnect();
  }
};

updatePatientIds();
