import jsPDF from "jspdf";
import { Parser } from "json2csv";

export default function ReportExport({ expenses }) {

 const exportPDF = ()=>{
  const pdf = new jsPDF();
  expenses.forEach((e,i)=>{
   pdf.text(`${e.title} - ₹${e.amount}`,10,10+(i*8));
  });
  pdf.save("SpendWise_Report.pdf");
 };

 const exportCSV = ()=>{
  const parser=new Parser();
  const csv=parser.parse(expenses);
  const blob=new Blob([csv]);
  const link=document.createElement("a");
  link.href=URL.createObjectURL(blob);
  link.download="SpendWise.csv";
  link.click();
 };

 return(
  <div className="flex gap-3">
   <button onClick={exportPDF} className="btn">Export PDF</button>
   <button onClick={exportCSV} className="btn">Export CSV</button>
  </div>
 );
}
