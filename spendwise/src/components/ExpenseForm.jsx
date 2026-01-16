import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Tesseract from "tesseract.js";

export default function ExpenseForm({ onAdd }) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food"
  });

  const scanReceipt = (file) => {
    setLoading(true);
    Tesseract.recognize(file, "eng").then(({ data }) => {
      const text = data.text;
      const amount = text.match(/₹\s?(\d+)/)?.[1] || "";
      setForm({ ...form, amount, title: text.split("\n")[0] });
      setLoading(false);
    });
  };

  const saveExpense = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      await axios.post("http://localhost:5000/api/expenses", form, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success("Expense added successfully");
      setForm({ title: "", amount: "", category: "Food" });
      onAdd();
    } catch {
      toast.error("Failed to save expense");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#020617] p-6 rounded-xl shadow-lg space-y-3">
      <h3 className="text-xl font-semibold">Add Expense</h3>

      <input
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
        placeholder="Title"
        className="auth-input"
      />

      <input
        type="number"
        value={form.amount}
        onChange={e => setForm({ ...form, amount: e.target.value })}
        placeholder="Amount"
        className="auth-input"
      />

      <select
        value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })}
        className="auth-input"
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Rent</option>
        <option>Other</option>
      </select>

      <input type="file" onChange={e => scanReceipt(e.target.files[0])} />

      <button
        onClick={saveExpense}
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded-lg"
      >
        {loading ? "Saving..." : "Save Expense"}
      </button>
    </div>
  );
}
