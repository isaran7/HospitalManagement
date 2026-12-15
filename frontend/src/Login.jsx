
import { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login({ onLogin, onCreateAccount })  {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      onLogin(response.data.token);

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

        <h1>Hospital Management</h1>
        <p>Admin Login Portal</p>

        {error && <div className="login-error">{error}</div>}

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
          <div className="register-footer">
  Don't have an account?{" "}
  <button type="button" onClick={onCreateAccount}>
    Create Account
  </button>
</div>
        <small>Authorized administrators only</small>
      </form>
    </div>
  );
}

export default Login;
