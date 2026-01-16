import axios from "axios";
import { useEffect, useState } from "react";

export default function AIInsights({ refresh }) {
  const [alerts, setAlerts] = useState([]);
  const [summary, setSummary] = useState({});

  const fetchAdvice = async () => {
    const res = await axios.get("http://localhost:5000/api/ai/analysis", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    setAlerts(res.data.alerts || []);
    setSummary(res.data.summary || {});
  };

  useEffect(() => {
    fetchAdvice();
  }, [refresh]);

  return (
    <div className="bg-[#020617] p-4 rounded-xl text-indigo-200 h-full">
      <h2 className="font-semibold mb-2 text-sm">AI Coach 🤖</h2>

      {alerts.length === 0 && (
        <p className="text-xs text-green-400">Your spending looks healthy 🎯</p>
      )}

      {alerts.map((a, i) => (
        <p key={i} className="text-xs text-red-400 mb-1">{a}</p>
      ))}

      <hr className="my-2 border-indigo-700/30"/>

      {Object.keys(summary).map((cat, i) => (
        <p key={i} className="text-xs">
          {cat}: ₹{summary[cat]}
        </p>
      ))}
    </div>
  );
}
