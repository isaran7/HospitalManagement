
import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/management";

function ManagementPanel() {
  const [activeTab, setActiveTab] = useState("appointments");

  const [profile, setProfile] = useState({
    name: "",
    email: ""
  });

  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: ""
  });

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [appointmentForm, setAppointmentForm] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
    department: ""
  });
    
    const [doctorForm, setDoctorForm] = useState({
  name: "",
  email: "",
  password: "",
  phone: "",
  specialization: "",
  department: "",
  experience: ""
});
  const [patientForm, setPatientForm] = useState({
  name: "",
  email: "",
  password: "",
  phone: "",
  age: "",
  gender: "",
  address: ""
});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("hospitalToken")}`
    }
  });

  const loadData = async () => {
    try {
      const config = getConfig();

      const [profileRes, patientsRes, doctorsRes, appointmentsRes] =
        await Promise.all([
          axios.get(`${API}/profile`, config),
          axios.get(`${API}/patients`, config),
          axios.get(`${API}/doctors`, config),
          axios.get(`${API}/appointments`, config)
        ]);

      setProfile(profileRes.data);

      setProfileForm({
        name: profileRes.data.name || "",
        email: profileRes.data.email || "",
        currentPassword: "",
        newPassword: ""
      });

      setPatients(patientsRes.data);
      setDoctors(doctorsRes.data);
      setAppointments(appointmentsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load management data");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await axios.put(
        `${API}/profile`,
        profileForm,
        getConfig()
      );

      setProfile(response.data.admin);

      setProfileForm({
        name: response.data.admin.name,
        email: response.data.admin.email,
        currentPassword: "",
        newPassword: ""
      });

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Profile update failed");
    }
  };

  const handleAppointmentCreate = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await axios.post(
        `${API}/appointments`,
        appointmentForm,
        getConfig()
      );

      setMessage("Appointment created successfully!");

      setAppointmentForm({
        patient: "",
        doctor: "",
        date: "",
        time: "",
        department: ""
      });

      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Appointment creation failed");
    }
  };
      
    

const handleDoctorCreate = async (e) => {
  e.preventDefault();
  setMessage("");
  setError("");

  try {
    await axios.post(
      `${API}/doctors/create`,
      {
        ...doctorForm,
        experience: doctorForm.experience
          ? Number(doctorForm.experience)
          : undefined
      },
      getConfig()
    );

    setMessage("Doctor account created successfully!");

    setDoctorForm({
      name: "",
      email: "",
      password: "",
      phone: "",
      specialization: "",
      department: "",
      experience: ""
    });

    // Refresh doctor list separately
    try {
      const response = await axios.get(`${API}/doctors`, getConfig());
      setDoctors(response.data);
    } catch (refreshError) {
      setError("Doctor created, but the doctor list could not refresh.");
    }

  } catch (err) {
    setMessage("");
    setError(
      err.response?.data?.message || "Doctor account creation failed"
    );
  }
};


const handlePatientCreate = async (e) => {
  e.preventDefault();
  setMessage("");
  setError("");

  try {
    await axios.post(
      "http://localhost:5000/api/patients/create",
      {
        ...patientForm,
        age: patientForm.age ? Number(patientForm.age) : undefined
      },
      getConfig()
    );

    setMessage("Patient account created successfully!");

    setPatientForm({
      name: "",
      email: "",
      password: "",
      phone: "",
      age: "",
      gender: "",
      address: ""
    });

    const response = await axios.get(`${API}/patients`, getConfig());
    setPatients(response.data);

  } catch (err) {
    setError(
      err.response?.data?.message || "Patient account creation failed"
    );
  }
};


  const handleStatusUpdate = async (id, status) => {
    setMessage("");
    setError("");

    try {
      await axios.patch(
        `${API}/appointments/${id}/status`,
        { status },
        getConfig()
      );

      setMessage("Appointment status updated!");
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Status update failed");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "11px",
    marginTop: "6px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    boxSizing: "border-box"
  };

  const buttonStyle = {
    padding: "10px 16px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  };

  return (
    <div style={{ padding: "25px", fontFamily: "Arial" }}>
      <h1>Management Dashboard</h1>
      <p>Welcome, {profile.name || "Management"}</p>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button style={buttonStyle} onClick={() => setActiveTab("appointments")}>
          My Appointments
        </button>

        <button style={buttonStyle} onClick={() => setActiveTab("create")}>
          Create Appointment
        </button>
        
        <button style={buttonStyle} onClick={() => setActiveTab("doctor")}>
  Create Doctor Account
</button>
        <button style={buttonStyle} onClick={() => setActiveTab("patient")}>
  Create Patient Account
</button>
        <button style={buttonStyle} onClick={() => setActiveTab("profile")}>
          My Profile
        </button>

        <button style={buttonStyle} onClick={() => setActiveTab("edit")}>
          Edit Profile
        </button>
      </div>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {activeTab === "profile" && (
        <section>
          <h2>Management Profile</h2>
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
        </section>
      )}

      {activeTab === "edit" && (
        <section>
          <h2>Edit Management Profile</h2>

          <form onSubmit={handleProfileUpdate}>
            <label>Name</label>
            <input
              style={inputStyle}
              value={profileForm.name}
              onChange={(e) =>
                setProfileForm({ ...profileForm, name: e.target.value })
              }
              required
            />

            <label>Email</label>
            <input
              type="email"
              style={inputStyle}
              value={profileForm.email}
              onChange={(e) =>
                setProfileForm({ ...profileForm, email: e.target.value })
              }
              required
            />

            <label>Current Password (only when changing password)</label>
            <input
              type="password"
              style={inputStyle}
              value={profileForm.currentPassword}
              onChange={(e) =>
                setProfileForm({
                  ...profileForm,
                  currentPassword: e.target.value
                })
              }
            />

            <label>New Password (leave blank to keep current password)</label>
            <input
              type="password"
              style={inputStyle}
              value={profileForm.newPassword}
              onChange={(e) =>
                setProfileForm({
                  ...profileForm,
                  newPassword: e.target.value
                })
              }
            />

            <button style={buttonStyle} type="submit">
              Save Changes
            </button>
          </form>
        </section>
      )}

      {activeTab === "create" && (
        <section>
          <h2>Create Appointment</h2>

          <form onSubmit={handleAppointmentCreate}>
            <label>Select Patient</label>
            <select
              style={inputStyle}
              value={appointmentForm.patient}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  patient: e.target.value
                })
              }
              required
            >
              <option value="">Choose Patient</option>
              {patients.map((patient) => (
                <option key={patient._id} value={patient._id}>
                  {patient.name} ({patient.email})
                </option>
              ))}
            </select>

            <label>Select Doctor</label>
            <select
              style={inputStyle}
              value={appointmentForm.doctor}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  doctor: e.target.value
                })
              }
              required
            >
              <option value="">Choose Doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name} - {doctor.specialization}
                </option>
              ))}
            </select>

            <label>Date</label>
            <input
              type="date"
              style={inputStyle}
              value={appointmentForm.date}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  date: e.target.value
                })
              }
              required
            />

            <label>Time</label>
            <input
              type="time"
              style={inputStyle}
              value={appointmentForm.time}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  time: e.target.value
                })
              }
              required
            />

            <label>Department</label>
            <input
              style={inputStyle}
              placeholder="Example: Cardiology"
              value={appointmentForm.department}
              onChange={(e) =>
                setAppointmentForm({
                  ...appointmentForm,
                  department: e.target.value
                })
              }
              required
            />

            <button style={buttonStyle} type="submit">
              Create Appointment
            </button>
          </form>
        </section>
      )}
 
     
{activeTab === "doctor" && (
  <section>
    <h2>Create Doctor Account</h2>

    <form onSubmit={handleDoctorCreate}>
      <label>Doctor Name</label>
      <input
        style={inputStyle}
        value={doctorForm.name}
        onChange={(e) =>
          setDoctorForm({ ...doctorForm, name: e.target.value })
        }
        placeholder="Enter doctor name"
        required
      />

      <label>Email</label>
      <input
        type="email"
        style={inputStyle}
        value={doctorForm.email}
        onChange={(e) =>
          setDoctorForm({ ...doctorForm, email: e.target.value })
        }
        placeholder="Enter email"
        required
      />

      <label>Password</label>
      <input
        type="password"
        style={inputStyle}
        value={doctorForm.password}
        onChange={(e) =>
          setDoctorForm({ ...doctorForm, password: e.target.value })
        }
        placeholder="Create password"
        required
      />

      <label>Phone Number</label>
      <input
        style={inputStyle}
        value={doctorForm.phone}
        onChange={(e) =>
          setDoctorForm({ ...doctorForm, phone: e.target.value })
        }
        placeholder="Enter phone number"
      />

      <label>Specialization</label>
      <input
        style={inputStyle}
        value={doctorForm.specialization}
        onChange={(e) =>
          setDoctorForm({ ...doctorForm, specialization: e.target.value })
        }
        placeholder="Example: Cardiologist"
      />

      <label>Department</label>
      <input
        style={inputStyle}
        value={doctorForm.department}
        onChange={(e) =>
          setDoctorForm({ ...doctorForm, department: e.target.value })
        }
        placeholder="Example: Cardiology"
      />

      <label>Experience (Years)</label>
      <input
        type="number"
        min="0"
        style={inputStyle}
        value={doctorForm.experience}
        onChange={(e) =>
          setDoctorForm({ ...doctorForm, experience: e.target.value })
        }
        placeholder="Enter experience"
      />

      <button style={buttonStyle} type="submit">
        Create Doctor Account
      </button>
    </form>
  </section>
)}


{activeTab === "patient" && (
  <section>
    <h2>Create Patient Account</h2>

    <form onSubmit={handlePatientCreate}>
      <label>Patient Name</label>
      <input
        style={inputStyle}
        value={patientForm.name}
        onChange={(e) =>
          setPatientForm({ ...patientForm, name: e.target.value })
        }
        placeholder="Enter patient name"
        required
      />

      <label>Email</label>
      <input
        type="email"
        style={inputStyle}
        value={patientForm.email}
        onChange={(e) =>
          setPatientForm({ ...patientForm, email: e.target.value })
        }
        placeholder="Enter email"
        required
      />

      <label>Password</label>
      <input
        type="password"
        style={inputStyle}
        value={patientForm.password}
        onChange={(e) =>
          setPatientForm({ ...patientForm, password: e.target.value })
        }
        placeholder="Create password"
        required
      />

      <label>Phone Number</label>
      <input
        style={inputStyle}
        value={patientForm.phone}
        onChange={(e) =>
          setPatientForm({ ...patientForm, phone: e.target.value })
        }
        placeholder="Enter phone number"
      />

      <label>Age</label>
      <input
        type="number"
        min="0"
        style={inputStyle}
        value={patientForm.age}
        onChange={(e) =>
          setPatientForm({ ...patientForm, age: e.target.value })
        }
        placeholder="Enter age"
      />

      <label>Gender</label>
      <select
        style={inputStyle}
        value={patientForm.gender}
        onChange={(e) =>
          setPatientForm({ ...patientForm, gender: e.target.value })
        }
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      <label>Address</label>
      <textarea
        style={inputStyle}
        value={patientForm.address}
        onChange={(e) =>
          setPatientForm({ ...patientForm, address: e.target.value })
        }
        placeholder="Enter address"
      />

      <button style={buttonStyle} type="submit">
        Create Patient Account
      </button>
    </form>
  </section>
)}

      {activeTab === "appointments" && (
        <section>
          <h2>Appointments Created by Management</h2>

          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "15px"
              }}
            >
              <thead>
                <tr>
                  {["Patient", "Doctor", "Department", "Date", "Time", "Status", "Update"].map(
                    (heading) => (
                      <th
                        key={heading}
                        style={{ border: "1px solid #ddd", padding: "10px" }}
                      >
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                      {appointment.patient?.name || "Unknown"}
                    </td>

                    <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                      {appointment.doctor?.name || "Unknown"}
                    </td>

                    <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                      {appointment.department}
                    </td>

                    <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                      {new Date(appointment.date).toLocaleDateString()}
                    </td>

                    <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                      {appointment.time}
                    </td>

                    <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                      {appointment.status}
                    </td>

                    <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                      <select
                        value={appointment.status}
                        onChange={(e) =>
                          handleStatusUpdate(appointment._id, e.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}

                {appointments.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{ padding: "15px", textAlign: "center" }}>
                      No appointments created yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

export default ManagementPanel;
