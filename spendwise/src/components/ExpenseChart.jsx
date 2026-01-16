import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ExpenseChart({ expenses }) {

  const categories = [...new Set(expenses.map(e => e.category))];
  const totals = categories.map(cat =>
    expenses.filter(e => e.category === cat).reduce((a,b)=>a+b.amount,0)
  );

  const colors = [
    "#6366f1","#22c55e","#f97316","#ec4899","#eab308","#14b8a6"
  ];

  const data = {
    labels: categories,
    datasets: [{
      label: "Category Spending",
      data: totals,
      backgroundColor: colors.slice(0, categories.length),
      borderRadius: 6,
      barThickness: 18   // 👈 smaller bar size
    }]
  };

  return (
    <div className="bg-[#020617] p-4 rounded-xl">
      <h3 className="mb-2 text-sm text-indigo-300">Category Wise Spending</h3>
      <Bar data={data} height={140}/>
    </div>
  );
}
