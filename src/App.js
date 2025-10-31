import "./App.css";
import { useState } from "react";
import LoginSignup from "./Components/LoginSignup/LoginSignup";
import Otp from "./Components/OTP/Otp";

function App() {
  const [currentStep, setCurrentStep] = useState("loginSignup");
  const [currentEmail, setCurrentEmail] = useState("");

  const handleLoginSuccess = (email) => {
    setCurrentEmail(email);
    setCurrentStep("otp");
  };

  const handleOtpSuccess = () => {};

  return (
    <div className="App">
      {currentStep === "loginSignup" && (
        <LoginSignup onLoginSuccess={handleLoginSuccess} />
      )}
      {currentStep === "otp" && (
        <Otp email={currentEmail} onOtpSuccess={handleOtpSuccess} />
      )}
    </div>
  );
}

export default App;
