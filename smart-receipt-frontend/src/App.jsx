import { useEffect, useState } from "react";
import UploadCard from "@/components/UploadCard";
import ReceiptList from "@/components/ReceiptList";
import { getReceipts } from "@/lib/api"; // API function import

function App() {
  const [receipts, setReceipts] = useState([]);

  // Data fetch karne ka function
  const fetchData = async () => {
    try {
      const data = await getReceipts();
      setReceipts(data);
    } catch (error) {
      console.error("Failed to fetch receipts", error);
    }
  };

  // 1. Pehli baar load hone par data mangwayen
  useEffect(() => {
    fetchData();

    // 2. Har 3 Second baad check karein (Live Updates k liye)
    const interval = setInterval(() => {
      fetchData();
    }, 3000);

    return () => clearInterval(interval); // Cleanup
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">🧾 SmartReceipt AI</h1>
        <p className="text-slate-500 mt-2">SaaS Dashboard for Automated Expense Tracking</p>
      </div>

      {/* Upload Component */}
      {/* Jab upload success ho, toh foran list refresh karo */}
      <UploadCard onUploadSuccess={fetchData} />

      {/* List Component */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4 ml-1">Recent Transactions</h2>
        <ReceiptList receipts={receipts} />
      </div>
    </div>
  );
}

export default App;