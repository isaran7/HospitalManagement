
import { useState } from "react";
import axios from "axios";
import "./Login.css";

function RoleLogin({ role, onLogin, onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const titles = {
    patient: "Patient Login",
    doctor: "Doctor Login",
    management: "Management Login"
  };

  const loginPaths = {
    patient: "/patient/login",
    doctor: "/doctor/login",
    management: "/login"
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        `http://localhost:5000/api/auth${loginPaths[role]}`,
        { email, password }
      );

      onLogin(response.data.token, role);

    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-icon">🏥</div>

        <h1>{titles[role]}</h1>
        <p>Hospital Management System</p>

        {error && (
          <div className="login-error">{error}</div>
        )}

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <button
          type="button"
          className="back-button"
          onClick={onBack}
        >
          Back to portal selection
        </button>
      </form>
    </div>
  );
}

export default RoleLogin;
