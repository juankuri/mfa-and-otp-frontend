import React from "react";
import Arrow_back from "../Assets/arrow_back.png";
import "./Otp.css";

const Otp = () => {
  return (
    <div className="container">
      <div className="header">
        
        <div className="titlecontainer">
          <h1 className="title">Login</h1>
          <div className="arrow-back">
          <img src={Arrow_back} alt="" />
        </div>
        </div>
        <div className="underline"></div>
      </div>

      <div className="information">
        <div className="notification">
          We have sent you a <strong>One-Time Password</strong> to your email
        </div>

        <div className="message">Please enter the OTP</div>
        <div className="remaining-time">11:11</div>
      </div>

      <div className="code">
        <div className="code-input">
          <input type="" maxLength={1} name="" id="" />
        </div>
        <div className="code-input">
          <input type="" maxLength={1} name="" id="" />
        </div>
        <div className="code-input">
          <input type="" maxLength={1} name="" id="" />
        </div>
        <div className="code-input">
          <input type="" maxLength={1} name="" id="" />
        </div>
      </div>

      <div className="submit-container">
        <div className="submit">Resend OTP</div>
        <div className="submit">Verify OTP</div>
      </div>
    </div>
  );
};

export default Otp;
