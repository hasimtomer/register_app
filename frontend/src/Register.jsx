import React, { useState } from "react";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const register = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/register", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      if (res.data?.email) {
        alert(`🎉 Registration successful! Welcome, ${res.data.name}`);
        setName(""); setEmail(""); setPassword("");
      }
    } catch (err) {
      if (err.response?.status === 400) {
        alert("❌ Email already registered");
      } else {
        alert("❌ Registration failed");
      }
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
        className="card shadow-lg p-4 text-center"
        style={{
          minWidth: "350px",
          maxWidth: "400px",
          borderRadius: "20px",
          backgroundColor: "#1f3c72",
          color: "white",
        }}
      >
        <h2 className="mb-4 fw-bold">Create Account ✨</h2>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
          onClick={register}
          disabled={loading}
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="mb-0">
          Already have an account?{" "}
          <span
            className="fw-bold"
            style={{ cursor: "pointer", textDecoration: "underline" }}
            onClick={() => (window.location.href = "/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
