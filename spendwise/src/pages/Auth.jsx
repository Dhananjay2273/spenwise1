import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Auth() {
  const nav = useNavigate();
  const [mode, setMode] = useState("login");
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({});

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email: form.email,
        password: form.password
      });
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch {
      alert("Invalid email or password");
    }
  };

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name: form.first + " " + form.last,
        email: form.email,
        password: form.password
      });
      alert("Account created successfully");
      setMode("login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#5e5b73]">
      <div className="w-[900px] h-[520px] bg-[#1c1b29] rounded-2xl flex overflow-hidden shadow-2xl">

        <div className="w-1/2 bg-[url('/auth.jpg')] bg-cover bg-center relative">
          <div className="absolute bottom-10 left-10 text-white">
            <h2 className="text-3xl font-bold">SpendWise</h2>
            <p className="text-sm mt-2">Smart AI Budget Manager</p>
          </div>
        </div>

        <div className="w-1/2 p-10 text-white">
          <h2 className="text-3xl font-bold mb-1">
            {mode === "login" ? "Login to your account" : "Create an account"}
          </h2>

          <p className="text-gray-400 mb-6">
            {mode === "login" ? "Don’t have an account?" : "Already have an account?"}
            <span onClick={()=>setMode(mode==="login"?"register":"login")}
              className="text-indigo-400 ml-2 cursor-pointer">
              {mode === "login" ? "Register" : "Login"}
            </span>
          </p>

          {mode === "register" && (
            <div className="flex gap-3">
              <input onChange={e=>setForm({...form,first:e.target.value})}
                className="auth-input" placeholder="First name"/>
              <input onChange={e=>setForm({...form,last:e.target.value})}
                className="auth-input" placeholder="Last name"/>
            </div>
          )}

          <input onChange={e=>setForm({...form,email:e.target.value})}
            className="auth-input" placeholder="Email"/>

          <div className="relative">
            <input type={show?"text":"password"}
              onChange={e=>setForm({...form,password:e.target.value})}
              className="auth-input" placeholder="Password"/>
            <span onClick={()=>setShow(!show)}
              className="absolute right-3 top-3 text-gray-400 cursor-pointer">👁</span>
          </div>

          <button
            onClick={mode==="login"?handleLogin:handleRegister}
            className="w-full bg-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-700">
            {mode === "login" ? "Login" : "Create account"}
          </button>
        </div>
      </div>
    </div>
  );
}
