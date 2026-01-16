import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function Login() {
  const nav = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const login = async () => {
    try{
      const res = await axios.post("http://localhost:5000/api/auth/login",{email,password});
      localStorage.setItem("token",res.data.token);
      nav("/dashboard");
    }catch(err){
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-black">
      <div className="bg-slate-900/80 backdrop-blur p-10 rounded-2xl shadow-2xl w-[420px]">
        <h1 className="text-3xl font-bold text-center mb-2 text-indigo-400">SpendWise</h1>
        <p className="text-gray-400 text-center mb-6">Smart AI Expense Manager</p>

        <input onChange={e=>setEmail(e.target.value)}
          className="w-full p-3 rounded bg-slate-800 mb-4" placeholder="Email"/>

        <input type="password" onChange={e=>setPassword(e.target.value)}
          className="w-full p-3 rounded bg-slate-800 mb-4" placeholder="Password"/>

        <button onClick={login}
          className="w-full bg-indigo-600 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition">
          Login
        </button>

        <div className="flex justify-between mt-4 text-sm text-gray-400">
          <Link to="/register" className="hover:text-indigo-400">Create Account</Link>
          <span className="hover:text-indigo-400 cursor-pointer">Forgot Password?</span>
        </div>
      </div>
    </div>
  );
}
