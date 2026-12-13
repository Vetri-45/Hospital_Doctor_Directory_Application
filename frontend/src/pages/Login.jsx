
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    username: "",
    password: "",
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
    setLoading(true);

    try {
      await login(form.username, form.password);

      // Navigate to the previous requested page,
      // or go to the doctor directory by default.
      const redirectTo = location.state?.from?.pathname || "/doctors";
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Invalid username or password"
          : "Server error. Is the backend running?"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      

      <div className="auth-page">
        <div className="card auth">
          <h2>Login</h2>

          {location.state?.message && (
            <p className="success">{location.state.message}</p>
          )}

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
              autoComplete="current-password"
              required
            />

            {error && <p className="error">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="ptag">
            No account?{" "}
            <Link to="/register" className="linktag">
              Register
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
