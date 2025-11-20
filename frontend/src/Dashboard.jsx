import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:8000/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch(() => alert("❌ Error loading dashboard"));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
      }}
    >
      <div
        className="card shadow-lg p-5 text-center text-dark"
        style={{
          minWidth: "350px",
          maxWidth: "500px",
          borderRadius: "20px",
        }}
      >
        <h1 className="mb-4" style={{ color: "#6a11cb" }}>
          Dashboard
        </h1>

        {user ? (
          <div className="d-flex flex-column align-items-center">
            {/* Bootstrap avatar icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="80"
              height="80"
              fill="#2575fc"
              className="bi bi-person-circle mb-3"
              viewBox="0 0 16 16"
            >
              <path d="M13.468 12.37C12.758 11.226 11.392 10.5 8 10.5s-4.758.726-5.468 1.87A6.987 6.987 0 0 0 8 15a6.987 6.987 0 0 0 5.468-2.63z" />
              <path fillRule="evenodd" d="M8 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
              <path fillRule="evenodd" d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1z" />
            </svg>

            <p className="fs-5 mb-2">
              <strong>Name: </strong> {user.name}
            </p>

            <p className="fs-5 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="bi bi-envelope me-2 text-primary"
                viewBox="0 0 16 16"
              >
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v.217l-8 4.8-8-4.8V4z" />
                <path d="M0 4.697v7.104l5.803-3.48L0 4.697zm6.761 3.896L16 11.801V4.697l-9.239 4.896z" />
              </svg>
              {user.email}
            </p>

            <button
              className="btn btn-danger d-flex align-items-center"
              onClick={logout}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="bi bi-box-arrow-right me-2"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M6 3a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6A.5.5 0 0 1 6 3zm3.146 3.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L9.5 7.707V13.5a.5.5 0 0 1-1 0v-5.793L8.146 7.854a.5.5 0 0 1 0-.708z"
                />
              </svg>
              Logout
            </button>
          </div>
        ) : (
          <p className="text-secondary fs-5">Loading...</p>
        )}
      </div>
    </div>
  );
}

