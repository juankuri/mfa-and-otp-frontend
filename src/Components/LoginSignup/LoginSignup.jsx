import React, { act, useState } from "react";
import "./LoginSignup.css";

import user_icon from "../Assets/person.png";
import mail_icon from "../Assets/mail.png";
import password_icon from "../Assets/password.png";

const LoginSignup = () => {
  const [action, setAction] = useState("Login");

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        {action === "Login" ? (
          <>
            {/* --- LOGIN --- */}
            <div className="txtfield">Email</div>
            <div className="input">
              <img src={mail_icon} alt="" />
              <input type="email" placeholder="juan@gmail.com" />
            </div>

            <div className="txtfield">Password</div>
            <div className="input" id="password-field">
              <img src={password_icon} alt="" />
              <input type="password" placeholder="Juanito!123" />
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
            {/* --- SIGN UP --- */}

            <div className="txtfield">Username</div>
            <div className="input">
              <img src={user_icon} alt="" />
              <input type="text" placeholder="Juanito11" />
            </div>

            <div className="txtfield">Email</div>
            <div className="input">
              <img src={mail_icon} alt="" />
              <input type="email" placeholder="juan@gmail.com" />
            </div>

            <div className="txtfield">Password</div>
            <div className="input">
              <img src={password_icon} alt="" />
              <input type="password" placeholder="Juanito!123" />
            </div>

            <div className="txtfield">Confrim Password</div>
            <div className="input">
              <img src={password_icon} alt="" />
              <input type="password" placeholder="Juanito!123" />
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

      <div className="submit-container">
        {/* <div
          className={action === "Login" ? "submit grey" : "submit"}
          onClick={() => {
            setAction("Sign Up");
          }}
        >
          Sign Up
        </div>
        <div
          className={action === "Sign Up" ? "submit grey" : "submit"}
          onClick={() => {
            setAction("Login");
          }}
        >
          Login
        </div> */}

        <div
          className="submit"
          onClick={() => {
            action === "Login" ? setAction("Sign Up") : setAction("Login");
          }}
        >
          Accept
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
