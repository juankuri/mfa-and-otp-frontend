import React, { useState } from "react";
import Arrow_back from "../Assets/arrow_back.png";
import "./Otp.css";

const Otp = ({ email, onOtpSuccess, onBack }) => {
  const [code, setCode] = useState(Array(6).fill(""));
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e, index) => {
    const val = e.target.value;
    if (/^\d?$/.test(val)) {
      const newCode = [...code];
      newCode[index] = val;
      setCode(newCode);

      if (val && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleVerify = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/auth/validate?email=${email}&code=${code.join(
          ""
        )}`,
        { method: "POST" }
      );

      if (!res.ok) {
        const msg = await res.text();
        setError(msg);
        setSuccess("");
      } else {
        setSuccess("OTP Verified! Logged in.");
        setError("");
        onOtpSuccess();
      }
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="titlecontainer">
          <h1 className="title">Login</h1>
          <div
            className="arrow-back"
            onClick={onBack}
            style={{ cursor: "pointer" }}
          >
            <img src={Arrow_back} alt="Back" />
          </div>
        </div>
        <div className="underline"></div>
      </div>

      {error && <div style={{ color: "red" }}>{error}</div>}
      {success && <div style={{ color: "green" }}>{success}</div>}

      <div className="information">
        <div className="notification">
          We have sent you a <strong>One-Time Password</strong> to your email
        </div>
        <div className="message">Please enter the OTP</div>
        <div className="remaining-time">11:11</div>
      </div>

      <div className="code">
        {code.map((c, i) => (
          <div className="code-input" key={i}>
            <input
              id={`otp-${i}`}
              type="text"
              maxLength={1}
              value={c}
              onChange={(e) => handleChange(e, i)}
            />
          </div>
        ))}
      </div>

      <div className="submit-container">
        <div className="submit" onClick={handleVerify}>
          Verify OTP
        </div>
      </div>
    </div>
  );
};

export default Otp;
