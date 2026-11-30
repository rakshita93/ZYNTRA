import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiMail, FiLock, FiArrowRight, FiShield, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/images/logos/zyntra-logo.png";
import "../../styles/pages/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        navigate(from, { replace: true });
      } else {
        setError(res.message || "Invalid email or password.");
      }
    } catch {
      setError("An error occurred during login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role) => {
    if (role === "admin") {
      setEmail("admin@zyntra.com");
      setPassword("admin123");
      login("admin@zyntra.com", "admin123").then(() => navigate("/admin"));
    } else {
      setEmail("customer@zyntra.com");
      setPassword("password123");
      login("customer@zyntra.com", "password123").then(() => navigate(from));
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          <div className="auth-logo-box">
            <Link to="/">
              <img src={logo} alt="ZYNTRA" className="auth-logo" />
            </Link>
          </div>

          <h2>Welcome Back</h2>
          <p className="auth-subtitle">
            Sign in to access your orders, saved bag, and wishlist.
          </p>

          {error && <div className="auth-error-banner">{error}</div>}

          {/* Quick Demo Login Credentials Bar */}
          <div className="demo-login-box">
            <span>Quick Demo Sign In:</span>
            <div className="demo-btn-group">
              <button
                type="button"
                className="demo-pill-btn customer"
                onClick={() => handleDemoLogin("customer")}
              >
                <FiUser /> Customer
              </button>
              <button
                type="button"
                className="demo-pill-btn admin"
                onClick={() => handleDemoLogin("admin")}
              >
                <FiShield /> Admin
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-with-icon">
                <FiMail className="input-icon" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <div className="label-with-link">
                <label>Password</label>
                <a href="#forgot" className="forgot-link">
                  Forgot?
                </a>
              </div>
              <div className="input-with-icon">
                <FiLock className="input-icon" />
                <input
                  type="password"
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="auth-submit-btn">
              {loading ? "Signing in..." : "Sign In"} <FiArrowRight />
            </button>
          </form>

          <div className="auth-footer-text">
            Don't have an account yet?{" "}
            <Link to="/register" className="auth-switch-link">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
