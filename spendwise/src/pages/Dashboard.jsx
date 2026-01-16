import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../ui/Sidebar";
import ExpenseChart from "../components/ExpenseChart";
import StatCard from "../components/StatCard";
import ExpenseForm from "../components/ExpenseForm";
import AIInsights from "../components/AIInsights";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [budget] = useState(20000);
  const [filter, setFilter] = useState("month");
  const [footerStats, setFooterStats] = useState({ total: 0, count: 0 });
  const [aiRefresh, setAiRefresh] = useState(0);

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const fetchExpenses = async () => {
    const res = await axios.get("http://localhost:5000/api/expenses", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setExpenses(res.data);
  };

  const fetchStats = async (type) => {
    const res = await axios.get(`http://localhost:5000/api/expenses/stats/${type}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setFooterStats(res.data);
  };

  useEffect(() => {
    fetchExpenses();
    fetchStats(filter);
  }, []);

  useEffect(() => {
    fetchStats(filter);
  }, [filter]);

  const totalExpenses = expenses.reduce((a, b) => a + b.amount, 0);
  const balance = budget - totalExpenses;

  return (
    <div className="flex bg-gradient-to-br from-[#0f172a] to-[#020617] min-h-screen text-white">
      <Sidebar />

      <div className="flex-1 p-8">

        {/* HEADER WITH LOGOUT */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <button onClick={logout}
            className="bg-red-600 px-4 py-1 rounded hover:bg-red-700">
            Logout
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <StatCard title="Balance" value={`₹${balance}`} />
          <StatCard title="Expenses" value={`₹${totalExpenses}`} />
          <StatCard title="Budget" value={`₹${budget}`} />
        </div>

        {/* MAIN */}
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            <ExpenseForm onAdd={() => {
              fetchExpenses();
              fetchStats(filter);
              setAiRefresh(aiRefresh + 1);
            }} />
            <ExpenseChart expenses={expenses} />
          </div>

          <div className="bg-[#020617] p-4 rounded-xl shadow-lg h-[260px] overflow-y-auto text-sm">
            <AIInsights refresh={aiRefresh} />
          </div>
        </div>

        {/* FOOTER STATS */}
        <div className="mt-10 bg-[#020617] p-6 rounded-xl shadow-lg text-indigo-300">
          <div className="flex gap-4 mb-4">
            <button onClick={() => setFilter("today")} className="px-4 py-1 bg-indigo-600 rounded">Today</button>
            <button onClick={() => setFilter("month")} className="px-4 py-1 bg-indigo-600 rounded">Month</button>
            <button onClick={() => setFilter("year")} className="px-4 py-1 bg-indigo-600 rounded">Year</button>
          </div>

          <h3 className="text-lg capitalize">{filter} Summary</h3>
          <p>Total Expenses: ₹{footerStats.total}</p>
          <p>Transactions: {footerStats.count}</p>
        </div>
      </div>
    </div>
  );
}
