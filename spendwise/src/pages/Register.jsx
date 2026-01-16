import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function Register(){
 const nav = useNavigate();
 const [form,setForm]=useState({});

 const register = async()=>{
  try{
   await axios.post("http://localhost:5000/api/auth/register",form);
   alert("Account Created Successfully!");
   nav("/");
  }catch(err){
   alert("Registration Failed");
  }
 };

 return(
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-black">
   <div className="bg-slate-900/80 p-10 rounded-2xl shadow-2xl w-[420px]">
    <h1 className="text-3xl font-bold text-center mb-2 text-green-400">Create Account</h1>

    <input onChange={e=>setForm({...form,name:e.target.value})}
      className="w-full p-3 bg-slate-800 rounded mb-3" placeholder="Name"/>

    <input onChange={e=>setForm({...form,email:e.target.value})}
      className="w-full p-3 bg-slate-800 rounded mb-3" placeholder="Email"/>

    <input type="password" onChange={e=>setForm({...form,password:e.target.value})}
      className="w-full p-3 bg-slate-800 rounded mb-4" placeholder="Password"/>

    <button onClick={register}
      className="w-full bg-green-600 py-3 rounded-xl font-semibold hover:bg-green-700">
      Register
    </button>

    <div className="text-center mt-4 text-gray-400 text-sm">
      Already have account? <Link to="/" className="text-indigo-400">Login</Link>
    </div>
   </div>
  </div>
 );
}
