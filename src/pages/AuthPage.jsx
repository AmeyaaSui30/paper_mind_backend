// src/components/AuthPage.jsx
import React, { useState } from "react";
import "./Auth.css";
import { auth } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

const BACKEND_URL = "http://localhost:8000";

async function callBackendMe(idToken) {
  try {
    const res = await fetch(`${BACKEND_URL}/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${idToken}`,
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("Backend returned error:", res.status, text);
      return { ok: false, status: res.status, text };
    }

    const data = await res.json();
    console.log("Backend /auth/me response:", data);
    return { ok: true, data };
  } catch (err) {
    console.error("Error calling backend:", err);
    return { ok: false, err };
  }
}

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleToggleForm = () => {
    setIsLogin(!isLogin);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("✅ Login successful");

      // Get fresh ID token
      const token = await userCredential.user.getIdToken(/* forceRefresh */ true);
      console.log("🔑 Firebase ID Token:", token);

      // Send to backend
      const backendResult = await callBackendMe(token);
      if (!backendResult.ok) {
        alert("Backend returned an error. See console for details.");
      }
    } catch (error) {
      console.error("❌ Login error:", error.message);
      alert(`Login error: ${error.message}`);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log("✅ Registration successful");

      // Get fresh ID token
      const token = await userCredential.user.getIdToken(true);
      console.log("🔑 Firebase ID Token:", token);

      // Send to backend
      const backendResult = await callBackendMe(token);
      if (!backendResult.ok) {
        alert("Backend returned an error. See console for details.");
      }
    } catch (error) {
      console.error("❌ Registration error:", error.message);
      alert(`Registration error: ${error.message}`);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form-container">
        <h2>{isLogin ? "Login" : "Register"}</h2>
        {isLogin ? (
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label>Email:</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Password:</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit">Login</button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit}>
            <div className="form-group">
              <label>Email:</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Password:</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Confirm Password:</label>
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>
            <button type="submit">Register</button>
          </form>
        )}
        <p onClick={handleToggleForm} className="toggle-link">
          {isLogin ? "Need an account? Register" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default AuthPage;
