import React from "react";
import "./WelcomeScreen.css";

const WelcomeScreen = ({ onContinue }) => {
  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <h1 className="welcome-title">Bienvenido a SoftService</h1>
        <p className="welcome-text">
          Inicia sesión o crea una cuenta para comenzar.
        </p>
        <button className="welcome-btn" onClick={onContinue}>
          Continuar
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
