import React, { useState } from "react";

export default function Dashboard({ onLogout, urls, setUrls }) {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  const handleShorten = (e) => {
    e.preventDefault();
    setError("");
    if (!longUrl.startsWith("http://") && !longUrl.startsWith("https://")) {
      setError("URL must start with http:// or https://");
      return;
    }
    // Use /s/:shortId format for short URL
    const shortId = Math.random().toString(36).substring(6);
    const fakeShort = window.location.origin + "/s/" + shortId;
    setShortUrl(fakeShort);
    setUrls(prev => [...prev, { long: longUrl, short: fakeShort }]);
    setLongUrl("");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(120deg, #89f7fe 0%, #66a6ff 100%)",
      fontFamily: "Segoe UI, Arial, sans-serif",
      padding: "40px 0"
    }}>
      <div style={{
        maxWidth: 600,
        margin: "60px auto",
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 8px 32px rgba(102,166,255,0.12)",
        padding: "32px 24px"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{
            color: "#1976d2",
            marginBottom: 12,
            fontWeight: 700,
            letterSpacing: 2
          }}>URL Shortener</h1>
          {onLogout && (
            <button
              onClick={onLogout}
              style={{
                padding: "8px 18px",
                background: "#d32f2f",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          )}
        </div>
        <form onSubmit={handleShorten} style={{ marginTop: 32 }}>
          <input
            type="text"
            value={longUrl}
            onChange={e => setLongUrl(e.target.value)}
            placeholder="Paste your long URL here"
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
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "1rem",
              background: "linear-gradient(90deg, #1976d2 60%, #66a6ff 100%)",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(102,166,255,0.15)"
            }}
          >
            Shorten URL
          </button>
        </form>
        {error && <div style={{ color: "#d32f2f", marginTop: 10, textAlign: "center" }}>{error}</div>}
        {shortUrl && (
          <div style={{
            marginTop: 24,
            padding: "14px",
            background: "#e3f2fd",
            borderRadius: 8,
            boxShadow: "0 1px 4px rgba(102,166,255,0.12)",
            textAlign: "center"
          }}>
            <span style={{ fontWeight: 600 }}>Short URL:</span> <a href={shortUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#1976d2" }}>{shortUrl}</a>
          </div>
        )}
        {urls.length > 0 && (
          <div style={{ marginTop: 36 }}>
            <h3 style={{ marginBottom: 14, color: "#1976d2" }}>Your URLs</h3>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "#f8fbff"
            }}>
              <thead>
                <tr style={{ background: "#e3f2fd" }}>
                  <th style={{ padding: "10px", border: "1px solid #bcdffb", fontWeight: 600 }}>Long URL</th>
                  <th style={{ padding: "10px", border: "1px solid #bcdffb", fontWeight: 600 }}>Short URL</th>
                </tr>
              </thead>
              <tbody>
                {urls.map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ padding: "10px", border: "1px solid #bcdffb", wordBreak: "break-all" }}>{item.long}</td>
                    <td style={{ padding: "10px", border: "1px solid #bcdffb" }}>
                      <a href={item.short} target="_blank" rel="noopener noreferrer" style={{ color: "#1976d2" }}>{item.short}</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <div style={{ textAlign: "center", color: "#1976d2", marginTop: 24, fontSize: 14 }}>
        Made with <span style={{ color: "#d32f2f" }}>♥</span> using React
      </div>
    </div>
  );
}