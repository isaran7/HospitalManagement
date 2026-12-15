
import { useEffect, useState } from "react";
import axios from "axios";

function PatientDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const [appointments, setAppointments] = useState([]);
  const [patientProfile, setPatientProfile] = useState(null);
const [profileError, setProfileError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const menuItems = [
    { id: "overview", label: "Overview", icon: "🏠" },
    { id: "appointments", label: "My Appointments", icon: "📅" },
    { id: "profile", label: "My Profile", icon: "👤" },
    { id: "records", label: "Medical Records", icon: "📄" }
  ];

  // Fetch patient's appointments
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("hospitalToken");

      const response = await axios.get(
        "http://localhost:5000/api/patients/my-appointments",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setAppointments(response.data);

    } catch (err) {
      console.error("Appointment error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load appointments."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

useEffect(() => {
  const fetchPatientProfile = async () => {
    try {
      const token = localStorage.getItem("hospitalToken");

      const response = await axios.get(
        "http://localhost:5000/api/patients/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setPatientProfile(response.data);

    } catch (error) {
      setProfileError(
        error.response?.data?.message || "Unable to load patient profile"
      );
    }
  };

  fetchPatientProfile();
}, []);


  const completedCount = appointments.filter(
    (item) => item.status === "Completed"
  ).length;

  const pendingCount = appointments.filter(
    (item) => item.status === "Pending"
  ).length;

  return (
    <div style={styles.layout}>

      {/* SIDEBAR */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>🏥 MediCare</h2>

        <p style={styles.portal}>PATIENT PORTAL</p>

        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              ...styles.menuButton,
              background:
                activeTab === item.id ? "#2563eb" : "transparent",
              color:
                activeTab === item.id ? "white" : "#334155"
            }}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </aside>

      {/* MAIN CONTENT */}
      <main style={styles.main}>

        <header style={styles.header}>
          <div>
            <h2>Patient Dashboard</h2>
            <p>Welcome to your personal healthcare portal.</p>
          </div>

          <div style={styles.avatar}>P</div>
        </header>

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <>
            <section style={styles.welcome}>
              <h1>Welcome, Patient! 👋</h1>
              <p>
                Manage your appointments and healthcare information
                in one place.
              </p>
            </section>

            <h2>Dashboard Overview</h2>

            <div style={styles.cards}>

              <div style={styles.card}>
                <h3>📅</h3>
                <p>My Appointments</p>
                <h2>{appointments.length}</h2>
              </div>

              <div style={styles.card}>
                <h3>✅</h3>
                <p>Completed Appointments</p>
                <h2>{completedCount}</h2>
              </div>

              <div style={styles.card}>
                <h3>⏳</h3>
                <p>Pending Appointments</p>
                <h2>{pendingCount}</h2>
              </div>

            </div>

            <section style={styles.panel}>
              <h2>Quick Information</h2>
              <p>
                You can view your appointment history
                using the My Appointments section.
              </p>

              <button
                style={styles.actionButton}
                onClick={() => setActiveTab("appointments")}
              >
                View My Appointments
              </button>
            </section>
          </>
        )}

        {/* MY APPOINTMENTS */}
        {activeTab === "appointments" && (
          <section style={styles.panel}>

            <div style={styles.appointmentHeader}>
              <div>
                <h2>My Appointments</h2>
                <p>View your hospital appointment history.</p>
              </div>

              <button
                style={styles.actionButton}
                onClick={fetchAppointments}
                disabled={loading}
              >
                {loading ? "Loading..." : "Refresh"}
              </button>
            </div>

            {error && (
              <p style={styles.error}>{error}</p>
            )}

            {loading ? (
              <p>Loading your appointments...</p>
            ) : appointments.length === 0 && !error ? (
              <div style={styles.empty}>
                <h2>📅</h2>
                <h3>No Appointments Found</h3>
                <p>You don't have any appointments yet.</p>
              </div>
            ) : (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Doctor</th>
                      <th style={styles.th}>Department</th>
                      <th style={styles.th}>Date</th>
                      <th style={styles.th}>Time</th>
                      <th style={styles.th}>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {appointments.map((item) => (
                      <tr key={item._id}>
                        <td style={styles.td}>
                          {item.doctor?.name || "Doctor unavailable"}
                        </td>

                        <td style={styles.td}>
                          {item.department}
                        </td>

                        <td style={styles.td}>
                          {new Date(item.date).toLocaleDateString()}
                        </td>

                        <td style={styles.td}>
                          {item.time}
                        </td>

                        <td style={styles.td}>
                          <span style={{
                            ...styles.status,
                            background:
                              item.status === "Completed"
                                ? "#dcfce7"
                                : item.status === "Cancelled"
                                ? "#fee2e2"
                                : item.status === "Confirmed"
                                ? "#dbeafe"
                                : "#fef3c7",
                            color:
                              item.status === "Completed"
                                ? "#166534"
                                : item.status === "Cancelled"
                                ? "#991b1b"
                                : item.status === "Confirmed"
                                ? "#1d4ed8"
                                : "#92400e"
                          }}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </section>
        )}

        {/* PROFILE */}
        {activeTab === "profile" && (
          <section style={styles.panel}>
            
<h2>My Profile</h2>

{profileError && (
  <p style={{ color: "red" }}>{profileError}</p>
)}

{patientProfile ? (
  <div>
    <p><strong>Patient ID:</strong> {patientProfile.patientId}</p>
    <p><strong>Full Name:</strong> {patientProfile.name}</p>
    <p><strong>Email:</strong> {patientProfile.email}</p>
    <p><strong>Phone:</strong> {patientProfile.phone || "Not provided"}</p>
    <p><strong>Age:</strong> {patientProfile.age ?? "Not provided"}</p>
    <p><strong>Gender:</strong> {patientProfile.gender || "Not provided"}</p>
    <p><strong>Address:</strong> {patientProfile.address || "Not provided"}</p>
  </div>
) : (
  <p>Loading patient profile...</p>
)}

          </section>
        )}

        {/* MEDICAL RECORDS */}
        {activeTab === "records" && (
          <section style={styles.panel}>
            <h2>Medical Records</h2>
            <p>Your medical records feature will be connected next.</p>
          </section>
        )}

      </main>
    </div>
  );
}

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background: "#f1f5f9",
    fontFamily: "Arial, sans-serif"
  },

  sidebar: {
    width: "250px",
    background: "white",
    padding: "25px 15px",
    boxSizing: "border-box",
    borderRight: "1px solid #e2e8f0"
  },

  logo: {
    color: "#2563eb",
    marginBottom: "35px"
  },

  portal: {
    color: "#94a3b8",
    fontSize: "12px",
    fontWeight: "bold",
    marginBottom: "15px"
  },

  menuButton: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "8px",
    textAlign: "left",
    fontSize: "14px",
    cursor: "pointer",
    marginBottom: "8px"
  },

  main: {
    flex: 1,
    padding: "30px",
    minWidth: 0
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px"
  },

  avatar: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold"
  },

  welcome: {
    background: "#2563eb",
    color: "white",
    padding: "30px",
    borderRadius: "12px",
    marginBottom: "30px"
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
    marginTop: "20px",
    marginBottom: "30px"
  },

  card: {
    background: "white",
    padding: "22px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
  },

  panel: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    marginTop: "20px"
  },

  appointmentHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "20px"
  },

  actionButton: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "11px 18px",
    borderRadius: "7px",
    cursor: "pointer"
  },

  tableWrapper: {
    width: "100%",
    overflowX: "auto"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left"
  },

  th: {
    padding: "14px",
    background: "#f1f5f9",
    borderBottom: "1px solid #e2e8f0",
    whiteSpace: "nowrap"
  },

  td: {
    padding: "14px",
    borderBottom: "1px solid #e2e8f0",
    whiteSpace: "nowrap"
  },

  status: {
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold"
  },

  empty: {
    textAlign: "center",
    padding: "40px 10px",
    color: "#64748b"
  },

  error: {
    color: "#dc2626",
    background: "#fee2e2",
    padding: "12px",
    borderRadius: "8px"
  }
};

export default PatientDashboard;
