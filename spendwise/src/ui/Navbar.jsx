import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();

  return (
    <div className="bg-slate-950 p-4 flex justify-between items-center shadow-lg">
      <h2 className="font-bold text-xl">Dashboard</h2>
      <button onClick={()=>{
        localStorage.clear();
        nav("/");
      }} className="bg-red-600 px-4 py-1 rounded">
        Logout
      </button>
    </div>
  );
}
