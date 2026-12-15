
import { useState } from "react";
import axios from "axios";
import "./CreateAccount.css";

function CreateAccount({ onBackToLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    setupKey: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name: form.name,
          email: form.email,
          password: form.password,
          setupKey: form.setupKey
        }
      );

      setMessage(response.data.message);

      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        setupKey: ""
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create account"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <form
        className="register-card"
        onSubmit={handleSubmit}
      >
        <div className="register-icon">🏥</div>

        <h1>Create Account</h1>
        <p>Register a hospital administrator</p>

        {message && (
          <div className="register-success">
            {message}
            <br />
            <button
              type="button"
              className="success-login-link"
              onClick={onBackToLogin}
            >
              Go to Login
            </button>
          </div>
        )}

        {error && (
          <div className="register-error">{error}</div>
        )}

        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Minimum 8 characters"
          value={form.password}
          onChange={handleChange}
          minLength={8}
          required
        />

        <label>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        <label>Admin Setup Key</label>
        <input
          type="password"
          name="setupKey"
          placeholder="Enter admin setup key"
          value={form.setupKey}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <div className="register-footer">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onBackToLogin}
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateAccount;
