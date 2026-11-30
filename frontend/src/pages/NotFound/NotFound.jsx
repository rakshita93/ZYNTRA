import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "120px 20px" }}>
      <h1 style={{ fontSize: "72px", color: "#0F4C5C", marginBottom: "12px" }}>
        404
      </h1>
      <h2 style={{ fontSize: "24px", color: "#222", marginBottom: "16px" }}>
        Page Not Found
      </h2>
      <p style={{ color: "#666", marginBottom: "30px", maxWidth: "460px", margin: "0 auto 30px" }}>
        The page you are looking for might have been removed, had its name changed,
        or is temporarily unavailable.
      </p>
      <Link to="/" className="primary-btn">
        Return to Homepage
      </Link>
    </div>
  );
}

export default NotFound;
