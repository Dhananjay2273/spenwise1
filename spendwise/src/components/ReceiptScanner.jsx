import { useState } from "react";
import Tesseract from "tesseract.js";

export default function ReceiptScanner({ onScan }) {
  const [loading, setLoading] = useState(false);

  const scan = (file) => {
    setLoading(true);
    Tesseract.recognize(file, "eng").then(({ data }) => {
      const text = data.text;
      const amount = text.match(/₹\s?(\d+)/)?.[1] || "";
      onScan(amount, text.split("\n")[0]);
      setLoading(false);
    });
  };

  return (
    <div className="bg-[#020617] p-4 rounded-xl">
      <input type="file" onChange={e => scan(e.target.files[0])} />
      {loading && <p className="text-indigo-400 mt-2">Scanning receipt...</p>}
    </div>
  );
}
