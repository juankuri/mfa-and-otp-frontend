import React, { useState } from "react";
import "./LoginSignup.css";

import user_icon from "../Assets/person.png";
import mail_icon from "../Assets/mail.png";
import password_icon from "../Assets/password.png";
import Spamham from "../Spamham/Spamham";

const LoginSignup = ({ onLoginSuccess }) => {
  const [action, setAction] = useState("Login");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ email, password }),
      });

      const text = await res.text();

      if (!res.ok) {
        setError(text || "Login failed");
        return;
      }

      console.log("Backend response:", text);
      setError("");
      onLoginSuccess(email);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Server error");
    }
  };

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: username,
          lastname: "",
          email,
          password,
          active: true,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Signup failed");
        return;
      }

      console.log("Signup success:", data);
      setError("");
      setAction("Login");
    } catch (err) {
      console.error("Fetch error:", err);

      setError("Server error");
    }
  };

  const handleSubmit = () => {
    if (action === "Login") handleLogin();
    else handleSignup();
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        {action === "Login" ? (
          <>
            <div className="txtfield">Email</div>
            <div className="input">
              <img src={mail_icon} alt="" />
              <input
                type="email"
                placeholder="juan@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="txtfield">Password</div>
            <div className="input" id="password-field">
              <img src={password_icon} alt="" />
              <input
                type="password"
                placeholder="Juanito!123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="links-container">
              <div className="link-forgot-password">
                Lost your password? <span>Click Here!</span>
              </div>

              <div className="underline" id="underline-login"></div>

              <div className="link" onClick={() => setAction("Sign Up")}>
                You don’t have an account yet? <span>Click here!</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="txtfield">Username</div>
            <div className="input">
              <img src={user_icon} alt="" />
              <input
                type="text"
                placeholder="Juanito11"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="txtfield">Email</div>
            <div className="input">
              <img src={mail_icon} alt="" />
              <input
                type="email"
                placeholder="juan@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="txtfield">Password</div>
            <div className="input">
              <img src={password_icon} alt="" />
              <input
                type="password"
                placeholder="Juanito!123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="txtfield">Confirm Password</div>
            <div className="input">
              <img src={password_icon} alt="" />
              <input
                type="password"
                placeholder="Juanito!123"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <div
              className="link"
              id="link-signup"
              onClick={() => setAction("Login")}
            >
              Already have an account? <span>Click here!</span>
            </div>
          </>
        )}
      </div>

      {error && <div className="error">{error}</div>}

      <div className="submit-container">
        <div className="submit" onClick={handleSubmit}>
          {action === "Login" ? "Login" : "Sign Up"}
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
