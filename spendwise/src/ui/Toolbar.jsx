export default function Toolbar(){
 return(
  <div className="bg-slate-900 p-3 flex gap-3 justify-end">
   <button className="bg-indigo-600 px-4 py-1 rounded">Today</button>
   <button className="bg-slate-700 px-4 py-1 rounded">Month</button>
   <button className="bg-slate-700 px-4 py-1 rounded">Year</button>
  </div>
 );
}
