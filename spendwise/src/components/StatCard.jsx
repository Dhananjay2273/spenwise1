export default function StatCard({ title, value }) {
  return (
    <div className="bg-[#020617] border border-indigo-600/40 rounded-xl p-6 shadow-lg hover:scale-105 transition">
      <p className="text-gray-400">{title}</p>
      <h2 className="text-3xl font-bold text-indigo-400">{value}</h2>
    </div>
  );
}
