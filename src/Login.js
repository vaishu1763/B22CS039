import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    // Simulate login/signup success
    setTimeout(() => {
      if (!email || !password) {
        setError("Please enter both email and password.");
        setLoading(false);
        return;
      }
      setToken("fake-token");
      setLoading(false);
      navigate("/dashboard");
    }, 600);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(120deg, #89f7fe 0%, #66a6ff 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Segoe UI, Arial, sans-serif"
    }}>
      <div style={{
        maxWidth: 400,
        width: "100%",
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 8px 32px rgba(102,166,255,0.12)",
        padding: "32px 24px"
      }}>
        <h2 style={{
          textAlign: "center",
          color: "#1976d2",
          fontWeight: 700,
          marginBottom: 20
        }}>
          {isSignup ? "Sign Up" : "Login"}
        </h2>
        <form onSubmit={handleSubmit} style={{ marginTop: 4 }}>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email"
            required
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "1rem",
              border: "1px solid #bcdffb",
              borderRadius: 8,
              marginBottom: 12,
              outline: "none"
            }}
          />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
            required
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "1rem",
              border: "1px solid #bcdffb",
              borderRadius: 8,
              marginBottom: 12,
              outline: "none"
            }}
          />
          {error && <div style={{ color: "#d32f2f", marginBottom: 10, textAlign: "center" }}>{error}</div>}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "1rem",
              background: "linear-gradient(90deg, #1976d2 60%, #66a6ff 100%)",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 2px 8px rgba(102,166,255,0.15)"
            }}
          >
            {loading ? "Processing..." : isSignup ? "Sign Up" : "Login"}
          </button>
        </form>
        <button
          type="button"
          onClick={() => setIsSignup(s => !s)}
          style={{
            marginTop: 16,
            width: "100%",
            padding: 12,
            background: "#eee",
            border: "none",
            borderRadius: 8,
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          {isSignup ? "Already have an account? Login" : "New user? Sign Up"}
        </button>
      </div>
    </div>
  );
}