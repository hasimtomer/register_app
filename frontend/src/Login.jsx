import React, { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(""); // for success/error messages
  const [messageType, setMessageType] = useState(""); // "success" or "danger"

  const login = async () => {
    if (!email || !password) {
      setMessage("Please enter email and password");
      setMessageType("danger");
      return;
    }

    setLoading(true);
    setMessage(""); // clear previous message

    try {
      const res = await axios.post("http://localhost:8000/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      localStorage.setItem("token", res.data.access_token);

      // Show success message
      setMessage("🎉 Login successful!");
      setMessageType("success");

      // Redirect after short delay
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1200);
    } catch (err) {
      if (err.response?.status === 401) {
        setMessage("❌ Invalid email or password");
      } else {
        setMessage("❌ Server error");
      }
      setMessageType("danger");
      console.error(err.response || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #1E3C72 0%, #2A5298 100%)",
        overflow: "hidden",
      }}
    >
      <div
        className="card shadow-lg p-5 text-center"
        style={{
          minWidth: "350px",
          maxWidth: "400px",
          borderRadius: "20px",
          backgroundColor: "#1f3c72",
          color: "white",
        }}
      >
        <h2 className="mb-4 fw-bold">Welcome Back 👋</h2>

        {/* Success/Error message */}
        {message && (
          <div
            className={`alert alert-${messageType} text-center`}
            role="alert"
          >
            {message}
          </div>
        )}

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="form-control mb-4"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-primary w-100 mb-3"
          onClick={login}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mb-0">
          Don't have an account?{" "}
          <span
            className="fw-bold"
            style={{ cursor: "pointer", textDecoration: "underline" }}
            onClick={() => (window.location.href = "/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
