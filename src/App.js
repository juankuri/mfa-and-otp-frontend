import "./App.css";
import { Component, useState } from "react";
import LoginSignup from "./Components/LoginSignup/LoginSignup";
import Otp from "./Components/OTP/Otp";
import Spamham from "./Components/Spamham/Spamham";

function App() {
  const [currentStep, setCurrentStep] = useState("loginSignup");
  const [currentEmail, setCurrentEmail] = useState("");

  const handleLoginSuccess = (email) => {
    setCurrentEmail(email);
    setCurrentStep("otp");
  };

  const handleOtpSuccess = () => {
    setCurrentStep("spamham");
  };

  const handleBackFromOtp = () => {
    setCurrentStep("loginSignup");
  };

  return (
    <div className="App">
      {currentStep === "loginSignup" && (
        <LoginSignup onLoginSuccess={handleLoginSuccess} />
      )}

      {currentStep === "otp" && (
        <Otp
          email={currentEmail}
          onOtpSuccess={handleOtpSuccess}
          onBack={handleBackFromOtp}
        />
      )}

      {currentStep === "spamham" && <Spamham />}
    </div>
    // <Email />
  );
}

export default App;
