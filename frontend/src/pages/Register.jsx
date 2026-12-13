
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirm: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await register(form.username, form.password);

      navigate("/login", {
        state: {
          message: "Registered! Please log in.",
        },
      });
    } catch (err) {
      setError(
        err.response?.status === 409
          ? "Username already exists"
          : "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    
    <div className="auth-page">
      <div className="card auth">
        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="username"
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            minLength={4}
            required
          />

          <input
            name="confirm"
            type="password"
            placeholder="Confirm password"
            value={form.confirm}
            onChange={handleChange}
            autoComplete="new-password"
            minLength={4}
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="ptag">
          Already have an account?{" "}
          <Link to="/login" className="linktag">
            Login
          </Link>
        </p>
      </div></div>
    </>
  );
}

export default Register;
