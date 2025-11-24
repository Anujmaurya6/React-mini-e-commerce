import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email) return alert("Enter your email first!");
    login(email);
    navigate("/");
  };

  return (
    <div className="max-w-sm mx-auto mt-20 card p-6 text-center">
      <h1 className="text-2xl font-semibold mb-4">🔐 Login</h1>
      <input
        type="email"
        placeholder="Enter your email"
        className="input mb-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleLogin} className="btn-primary w-full">
        Login
      </button>
    </div>
  );
};

export default Login;
