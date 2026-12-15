import DoctorDashboard from "./DoctorDashboard";
import { useState } from "react";
import axios from "axios";
import PatientDashboard from "./PatientDashboard";
import RoleSelection from "./RoleSelection";
import RoleLogin from "./RoleLogin";
import Dashboard from "./Dashboard";
import ManagementPanel from "./ManagementPanel";

function App() {
  const [role, setRole] = useState(
    localStorage.getItem("hospitalRole")
  );

  const [token, setToken] = useState(
    localStorage.getItem("hospitalToken")
  );

  const [selectedRole, setSelectedRole] = useState(null);

  const handleLogin = (newToken, userRole) => {
    localStorage.setItem("hospitalToken", newToken);
    localStorage.setItem("hospitalRole", userRole);

    setToken(newToken);
    setRole(userRole);
  };

  const handleLogout = () => {
    localStorage.removeItem("hospitalToken");
    localStorage.removeItem("hospitalRole");

    delete axios.defaults.headers.common["Authorization"];

    setToken(null);
    setRole(null);
    setSelectedRole(null);
  };

  if (token && role) {
    axios.defaults.headers.common["Authorization"] =
      `Bearer ${token}`;

    return (
      <>
        <div className="logout-bar">
          <span>{role.toUpperCase()}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>

       {role === "management" ? (
  <ManagementPanel />
) : role === "patient" ? (
  <PatientDashboard />
) : role === "doctor" ? (
  <DoctorDashboard />
) : (
  <div style={{ padding: "30px" }}>
    <h2>Invalid user role.</h2>
  </div>

)}
      </>
    );
  }

  if (selectedRole) {
    return (
      <RoleLogin
        role={selectedRole}
        onLogin={handleLogin}
        onBack={() => setSelectedRole(null)}
      />
    );
  }

  return <RoleSelection onSelect={setSelectedRole} />;
}

export default App;
