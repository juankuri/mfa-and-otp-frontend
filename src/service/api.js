import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080", 
  headers: {
    "Content-Type": "application/json",
  },
});

export const signup = (userData) => API.post("/user", userData);

export const login = (loginData) => API.post("/user/login", loginData);

export const sendOtp = (email) => API.post("/otp/generate", { email });

export const verifyOtp = (email, code) => API.post("/otp/verify", { email, code });

export default API;
