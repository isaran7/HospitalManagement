
import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/doctors";

function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState("appointments");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("hospitalToken")}`
    }
  });

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [profileResponse, appointmentResponse] = await Promise.all([
        axios.get(`${API}/profile`, getConfig()),
        axios.get(`${API}/appointments`, getConfig())
      ]);

      setDoctor(profileResponse.data);
      setAppointments(appointmentResponse.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load doctor dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      setMessage("");
      setError("");

      await axios.patch(
        `${API}/appointments/${id}/status`,
        { status },
        getConfig()
      );

      setMessage("Appointment status updated successfully!");
      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update appointment"
      );
    }
  };

  const buttonStyle = {
    padding: "10px 16px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  };

  const cardStyle = {
    background: "white",
    padding: "18px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
  };

  if (loading) {
    return <h2 style={{ padding: "25px" }}>Loading Doctor Dashboard...</h2>;
  }

  return (
    <div style={{
      padding: "25px",
      background: "#f4f6fb",
      minHeight: "100vh",
      fontFamily: "Arial"
    }}>
      <h1>Doctor Dashboard</h1>

      <h3>Welcome, Dr. {doctor?.name || "Doctor"}</h3>

      <div style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        margin: "20px 0"
      }}>
        <button
          style={buttonStyle}
          onClick={() => setActiveTab("appointments")}
        >
          My Appointments
        </button>

        <button
          style={buttonStyle}
          onClick={() => setActiveTab("profile")}
        >
          My Profile
        </button>

        <button style={buttonStyle} onClick={loadData}>
          Refresh
        </button>
      </div>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {activeTab === "profile" && (
        <div style={cardStyle}>
          <h2>Doctor Profile</h2>
          <p><strong>Name:</strong> {doctor?.name}</p>
          <p><strong>Email:</strong> {doctor?.email}</p>
          <p><strong>Phone:</strong> {doctor?.phone || "Not provided"}</p>
          <p><strong>Specialization:</strong> {doctor?.specialization || "Not provided"}</p>
          <p><strong>Department:</strong> {doctor?.department || "Not provided"}</p>
          <p><strong>Experience:</strong> {doctor?.experience ?? "Not provided"} years</p>
        </div>
      )}

      {activeTab === "appointments" && (
        <>
          <h2>My Appointments</h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "15px",
            marginBottom: "25px"
          }}>
            <div style={cardStyle}>
              <h3>Total</h3>
              <h2>{appointments.length}</h2>
            </div>

            <div style={cardStyle}>
              <h3>Pending</h3>
              <h2>{appointments.filter(a => a.status === "Pending").length}</h2>
            </div>

            <div style={cardStyle}>
              <h3>Confirmed</h3>
              <h2>{appointments.filter(a => a.status === "Confirmed").length}</h2>
            </div>

            <div style={cardStyle}>
              <h3>Completed</h3>
              <h2>{appointments.filter(a => a.status === "Completed").length}</h2>
            </div>
          </div>

          <div style={{ overflowX: "auto", background: "white" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse"
            }}>
              <thead>
                <tr>
                  {[
                    "Patient",
                    "Phone",
                    "Department",
                    "Date",
                    "Time",
                    "Status",
                    "Update Status"
                  ].map(heading => (
                    <th key={heading} style={{
                      border: "1px solid #ddd",
                      padding: "12px",
                      textAlign: "left"
                    }}>
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {appointments.map(appointment => (
                  <tr key={appointment._id}>
                    <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                      {appointment.patient?.name || "Unknown"}
                    </td>

                    <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                      {appointment.patient?.phone || "Not provided"}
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
                        onChange={e =>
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
                    <td colSpan="7" style={{
                      padding: "20px",
                      textAlign: "center"
                    }}>
                      No appointments assigned to you yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default DoctorDashboard;
