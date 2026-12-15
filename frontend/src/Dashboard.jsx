
import { useEffect, useState } from "react";

import axios from "axios";

import {
  Users,
  Stethoscope,
  CalendarCheck,
  Clock,
  Search,
  Bell
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import Charts from "./components/Charts";

const API = "http://localhost:5000/api/dashboard";
const formInputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  border: "1px solid #ddd",
  borderRadius: "6px",
  boxSizing: "border-box",
  fontSize: "14px"
};

const formButtonStyle = {
  width: "100%",
  padding: "12px",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginTop: "15px",
  fontSize: "15px"
};
function App() {
  const [statistics, setStatistics] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    pendingAppointments: 0,
    completedAppointments: 0,
    todayAppointments: 0
  });

  const [appointments, setAppointments] = useState([]);

  const [chartData, setChartData] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
const [showPatientForm, setShowPatientForm] = useState(false);
const [creatingPatient, setCreatingPatient] = useState(false);
const [patientError, setPatientError] = useState("");
const [patientSuccess, setPatientSuccess] = useState("");

const [patientForm, setPatientForm] = useState({
  name: "",
  email: "",
  password: "",
  phone: "",
  age: "",
  gender: "",
  address: ""
});
  // Fetch dashboard data

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        statsResponse,
        appointmentResponse,
        chartResponse
      ] = await Promise.all([
        axios.get(`${API}/statistics`),
        axios.get(`${API}/appointments`),
        axios.get(`${API}/appointment-chart`)
      ]);

      setStatistics(statsResponse.data);

      setAppointments(appointmentResponse.data);

      setChartData(chartResponse.data);

    } catch (err) {
      console.error("Dashboard error:", err);

      setError(
        "Unable to connect to hospital server. Please check the backend and database."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Search appointments

  const filteredAppointments = appointments.filter(
    (item) => {
      const patientName =
        item.patient?.name || "";

      const doctorName =
        item.doctor?.name || "";

      return (
        patientName.toLowerCase().includes(
          search.toLowerCase()
        ) ||
        doctorName.toLowerCase().includes(
          search.toLowerCase()
        ) ||
        item.department.toLowerCase().includes(
          search.toLowerCase()
        )
      );
    }
  );
    
const handleCreatePatient = async (e) => {
  e.preventDefault();

  try {
    setCreatingPatient(true);
    setPatientError("");
    setPatientSuccess("");

    const token = localStorage.getItem("hospitalToken");

    if (!token) {
      setPatientError("Please login as Management first.");
      return;
    }

    await axios.post(
      "http://localhost:5000/api/patients/create",
      patientForm,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setPatientSuccess("Patient account created successfully!");

    setPatientForm({
      name: "",
      email: "",
      password: "",
      phone: "",
      age: "",
      gender: "",
      address: ""
    });

    await fetchDashboard();

  } catch (err) {
    setPatientError(
      err.response?.data?.message ||
      "Unable to create patient account."
    );
  } finally {
    setCreatingPatient(false);
  }
};

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* HEADER */}

        <header className="top-header">

          <div>
            <h2>Hospital Dashboard</h2>

            <p>
              Welcome back, Administrator!
            </p>
          </div>

          <div className="header-right">

            <button className="notification">
              <Bell size={20} />
            </button>

            <div className="admin-profile">
              <div className="profile-avatar">
                AD
              </div>

              <div>
                <strong>Admin</strong>
                <span>Administrator</span>
              </div>
            </div>

          </div>

        </header>

        {/* PAGE CONTENT */}

        <div className="dashboard-content">
        
{showPatientForm && (
  <div style={{
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.55)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    padding: "20px"
  }}>
    <div style={{
      background: "white",
      padding: "30px",
      borderRadius: "12px",
      width: "100%",
      maxWidth: "500px",
      maxHeight: "90vh",
      overflowY: "auto"
    }}>

      <h2>Create Patient Account</h2>
      <p>Enter the patient's details below.</p>

      {patientError && (
        <p style={{ color: "red" }}>{patientError}</p>
      )}

      {patientSuccess && (
        <p style={{ color: "green" }}>{patientSuccess}</p>
      )}

      <form onSubmit={handleCreatePatient}>

        <input
          required
          placeholder="Patient Name"
          value={patientForm.name}
          onChange={(e) => setPatientForm({
            ...patientForm,
            name: e.target.value
          })}
          style={formInputStyle}
        />

        <input
          required
          type="email"
          placeholder="Email Address"
          value={patientForm.email}
          onChange={(e) => setPatientForm({
            ...patientForm,
            email: e.target.value
          })}
          style={formInputStyle}
        />

        <input
          required
          type="password"
          minLength={6}
          placeholder="Create Password (minimum 6 characters)"
          value={patientForm.password}
          onChange={(e) => setPatientForm({
            ...patientForm,
            password: e.target.value
          })}
          style={formInputStyle}
        />

        <input
          placeholder="Phone Number"
          value={patientForm.phone}
          onChange={(e) => setPatientForm({
            ...patientForm,
            phone: e.target.value
          })}
          style={formInputStyle}
        />

        <input
          type="number"
          placeholder="Age"
          value={patientForm.age}
          onChange={(e) => setPatientForm({
            ...patientForm,
            age: e.target.value
          })}
          style={formInputStyle}
        />

        <select
          value={patientForm.gender}
          onChange={(e) => setPatientForm({
            ...patientForm,
            gender: e.target.value
          })}
          style={formInputStyle}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <textarea
          placeholder="Address"
          value={patientForm.address}
          onChange={(e) => setPatientForm({
            ...patientForm,
            address: e.target.value
          })}
          style={formInputStyle}
        />

        <button
          type="submit"
          disabled={creatingPatient}
          style={{
            ...formButtonStyle,
            background: "#2563eb"
          }}
        >
          {creatingPatient ? "Creating..." : "Create Patient Account"}
        </button>

        <button
          type="button"
          onClick={() => setShowPatientForm(false)}
          style={{
            ...formButtonStyle,
            background: "#64748b",
            marginTop: "10px"
          }}
        >
          Close
        </button>

      </form>
    </div>
  </div>
)}

          <div className="welcome-section">

            <div>
              <h1>Overview</h1>

              <p>
                Here's what's happening in your hospital today.
              </p>
            </div>

            <button
              className="refresh-button"
              onClick={fetchDashboard}
              disabled={loading}
            >
              {loading ? "Loading..." : "Refresh Data"}
            </button>
            <button
  className="refresh-button"
  onClick={() => {
    setShowPatientForm(true);
    setPatientError("");
    setPatientSuccess("");
  }}
>
  + Create Patient
</button>

          </div>

          {/* ERROR */}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {/* STATISTICS */}

          <div className="stats-grid">

            <StatCard
              title="Total Patients"
              value={statistics.totalPatients}
              icon={Users}
              color="#e7efff"
            />

            <StatCard
              title="Total Doctors"
              value={statistics.totalDoctors}
              icon={Stethoscope}
              color="#e5f8ef"
            />

            <StatCard
              title="Appointments"
              value={statistics.totalAppointments}
              icon={CalendarCheck}
              color="#f0eaff"
            />

            <StatCard
              title="Pending Requests"
              value={statistics.pendingAppointments}
              icon={Clock}
              color="#fff1df"
            />

          </div>

          {/* CHART */}

          <div className="charts-grid">

            <Charts data={chartData} />

            <div className="summary-card">

              <h3>Today's Summary</h3>

              <p>Hospital activity</p>

              <div className="summary-item">
                <span>Today's Appointments</span>
                <strong>
                  {statistics.todayAppointments}
                </strong>
              </div>

              <div className="summary-item">
                <span>Pending Appointments</span>
                <strong>
                  {statistics.pendingAppointments}
                </strong>
              </div>

              <div className="summary-item">
                <span>Completed Appointments</span>
                <strong>
                  {statistics.completedAppointments}
                </strong>
              </div>

            </div>

          </div>

          {/* APPOINTMENTS TABLE */}

          <div className="table-card">

            <div className="table-header">

              <div>
                <h3>Recent Appointments</h3>

                <p>
                  Latest hospital appointment records
                </p>
              </div>

              <div className="search-box">

                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search appointments..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />

              </div>

            </div>

            {loading ? (
              <p className="table-message">
                Loading appointments...
              </p>
            ) : (

              <div className="table-wrapper">

                <table>

                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Department</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredAppointments.map((item) => (

                      <tr key={item._id}>

                        <td>
                          {item.patient?.name || "Unknown"}
                        </td>

                        <td>
                          {item.doctor?.name || "Unknown"}
                        </td>

                        <td>{item.department}</td>

                        <td>
                          {new Date(item.date).toLocaleDateString()}
                        </td>

                        <td>{item.time}</td>

                        <td>
                          <span
                            className={`status ${item.status.toLowerCase()}`}
                          >
                            {item.status}
                          </span>
                        </td>

                      </tr>

                    ))}

                    {filteredAppointments.length === 0 && (
                      <tr>
                        <td colSpan="6" className="empty-row">
                          No appointments found.
                        </td>
                      </tr>
                    )}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </div>

      </main>

    </div>
  );
}

export default App;
