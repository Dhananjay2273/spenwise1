import axios from "axios";
import { useEffect, useState } from "react";

export default function ExpenseTable() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/expenses", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
    .then(res => setExpenses(res.data))
    .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <div className="bg-slate-900 p-6 rounded-xl shadow-xl">
        <h2 className="font-bold text-lg mb-3">Recent Transactions</h2>
        <table className="w-full text-left">
          <thead className="text-gray-400">
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e,i)=>(
              <tr key={i} className="border-b border-gray-700">
                <td>{new Date(e.date).toLocaleDateString()}</td>
                <td>{e.title}</td>
                <td>{e.category}</td>
                <td className="text-red-400">₹{e.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
