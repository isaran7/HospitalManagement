
import "./RoleSelection.css";

function RoleSelection({ onSelect }) {
  return (
    <div className="role-container">
      <div className="role-header">
        <div className="hospital-logo">🏥</div>
        <h1>Hospital Management System</h1>
        <p>Welcome! Select your login portal</p>
      </div>

      <div className="role-cards">

        <div className="role-card patient">
          <div className="role-icon">👤</div>
          <h2>Patient</h2>
          <p>Access your profile and appointments</p>
          <button onClick={() => onSelect("patient")}>
            Patient Login
          </button>
        </div>

        <div className="role-card doctor">
          <div className="role-icon">🩺</div>
          <h2>Doctor</h2>
          <p>Manage consultations and appointments</p>
          <button onClick={() => onSelect("doctor")}>
            Doctor Login
          </button>
        </div>

        <div className="role-card management">
          <div className="role-icon">🛡️</div>
          <h2>Management</h2>
          <p>Manage hospital operations</p>
          <button onClick={() => onSelect("management")}>
            Management Login
          </button>
        </div>

      </div>
    </div>
  );
}

export default RoleSelection;
