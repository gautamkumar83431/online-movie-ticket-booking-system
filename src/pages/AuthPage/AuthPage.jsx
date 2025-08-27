// src/pages/AuthPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AuthPage.css";

const API_BASE = "http://localhost:5000/api";

const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(e).toLowerCase());
const pwOk = (p) => /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(p);

export default function AuthPage() {
  const [tab, setTab] = useState("login"); // login | signup | forgot | admin
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");

  const [resetCode, setResetCode] = useState("");
  const [newPw, setNewPw] = useState("");
  const [newPw2, setNewPw2] = useState("");

  const navigate = useNavigate();

  const resetUI = () => {
    setMsg(null);
    setLoading(false);
  };

  // ---------- Signup ----------
  const handleSignup = async (e) => {
    e.preventDefault();
    resetUI();
    if (!name.trim()) return setMsg("Please enter your name.");
    if (!emailOk(email)) return setMsg("Invalid email.");
    if (!pwOk(pw)) return setMsg("Password must be ≥8 chars with a letter & a number.");
    if (pw !== pw2) return setMsg("Passwords do not match.");
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password: pw })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");
      setMsg("Signup success! You can now login.");
      setTab("login");
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------- User Login ----------
  const handleLogin = async (e) => {
    e.preventDefault();
    resetUI();
    if (!emailOk(email)) return setMsg("Invalid email.");
    if (!pw) return setMsg("Password required.");
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pw })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setMsg("Login success!");
      navigate("/"); // redirect to home after user login
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------- Forgot Password ----------
  const handleForgotSend = async (e) => {
    e.preventDefault();
    resetUI();
    if (!emailOk(email)) return setMsg("Invalid email.");
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/auth/forgot`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to send reset code");
      setMsg("Reset code sent! (Check server console in this demo)");
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    resetUI();
    if (!emailOk(email)) return setMsg("Invalid email.");
    if (!resetCode.trim()) return setMsg("Enter reset code.");
    if (!pwOk(newPw)) return setMsg("New password must be ≥8 chars with a letter & a number.");
    if (newPw !== newPw2) return setMsg("Passwords do not match.");
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/auth/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: resetCode, newPassword: newPw })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Reset failed");
      setMsg("Password reset! You can now login.");
      setTab("login");
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------- Admin Login ----------
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    resetUI();
    if (!emailOk(email)) return setMsg("Invalid email.");
    if (!pw) return setMsg("Password required.");
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pw })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Admin login failed");

      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("admin", JSON.stringify(data.admin));

      setMsg("Admin login success!");

      // ✅ Redirect to TicketDetails page after admin login
      navigate("/TicketFormDetails", {
        state: {
          name: data.admin?.name || "Admin",
          email: data.admin?.email,
          ticketData: {}, // placeholder (load bookings later)
          cart: []
        }
      });
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------- Tab Button ----------
  const TabButton = ({ id, label }) => (
    <button
      className={`btn ${tab === id ? "btn-danger" : "btn-outline-danger"} me-2 mb-3`}
      onClick={() => { setMsg(null); setTab(id); }}
      type="button"
    >
      {label}
    </button>
  );

  return (
    <div className="container py-4" style={{ maxWidth: 520 }}>
      <h3 className="mb-33 text-center">TicketBooking Auth</h3>

      <div className="mb-3 d-flex flex-wrap">
        <TabButton id="login" label="User Login" />
        <TabButton id="signup" label="User Sign Up" />
        <TabButton id="forgot" label="Forgot Password" />
        <TabButton id="admin" label="Admin Login" />
      </div>

      {msg && (
        <div className="alert alert-info py-2">{msg}</div>
      )}

      {/* ---------- Sign Up ---------- */}
      {tab === "signup" && (
        <form onSubmit={handleSignup} className="card p-3 shadow-sm">
          <div className="mb-2">
            <label className="form-label">Name</label>
            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="mb-2">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-2">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" value={pw} onChange={(e) => setPw(e.target.value)} required />
            <small className="text-muted">Min 8 chars, include a letter & number.</small>
          </div>
          <div className="mb-3">
            <label className="form-label">Confirm Password</label>
            <input className="form-control" type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} required />
          </div>
          <button className="btn btn-danger w-100" disabled={loading}>{loading ? "Please wait..." : "Sign Up"}</button>
        </form>
      )}

      {/* ---------- User Login ---------- */}
      {tab === "login" && (
        <form onSubmit={handleLogin} className="card p-3 shadow-sm">
          <div className="mb-2">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" value={pw} onChange={(e) => setPw(e.target.value)} required />
          </div>
          <button className="btn btn-danger w-100" disabled={loading}>{loading ? "Please wait..." : "Login"}</button>
        </form>
      )}

      {/* ---------- Forgot Password ---------- */}
      {tab === "forgot" && (
        <div className="card p-3 shadow-sm">
          <form onSubmit={handleForgotSend}>
            <div className="mb-2">
              <label className="form-label">Email</label>
              <input className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <button className="btn btn-outline-danger w-100 mb-2" disabled={loading}>
              {loading ? "Sending..." : "Send Reset Code"}
            </button>
          </form>

          <hr className="my-3" />

          <form onSubmit={handleReset}>
            <div className="mb-2">
              <label className="form-label">Reset Code</label>
              <input className="form-control" value={resetCode} onChange={(e) => setResetCode(e.target.value)} required />
            </div>
            <div className="mb-2">
              <label className="form-label">New Password</label>
              <input className="form-control" type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Confirm New Password</label>
              <input className="form-control" type="password" value={newPw2} onChange={(e) => setNewPw2(e.target.value)} required />
            </div>
            <button className="btn btn-danger w-100" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        </div>
      )}

      {/* ---------- Admin Login ---------- */}
      {tab === "admin" && (
        <form onSubmit={handleAdminLogin} className="card p-3 shadow-sm">
          <div className="mb-2">
            <label className="form-label">Admin Email</label>
            <input className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Admin Password</label>
            <input className="form-control" type="password" value={pw} onChange={(e) => setPw(e.target.value)} required />
          </div>
          <button className="btn btn-dark w-100" disabled={loading}>
            {loading ? "Please wait..." : "Admin Login"}
          </button>
          <small className="text-muted mt-2 d-block">
            Need an admin? Insert one manually in MongoDB `admins` collection.
          </small>
        </form>
      )}
    </div>
  );
}
