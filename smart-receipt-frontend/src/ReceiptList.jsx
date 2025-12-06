import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle, XCircle, Clock } from "lucide-react";

export default function ReceiptList({ receipts }) {
  
  // Status ko sunder dikhane k liye helper function
  const getStatusBadge = (status) => {
    switch (status) {
      case "COMPLETED":
        return <Badge className="bg-green-500 hover:bg-green-600"><CheckCircle className="w-3 h-3 mr-1"/> Done</Badge>;
      case "PROCESSING":
        return <Badge className="bg-yellow-500 hover:bg-yellow-600"><Loader2 className="w-3 h-3 mr-1 animate-spin"/> Processing</Badge>;
      case "FAILED":
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1"/> Failed</Badge>;
      default:
        return <Badge variant="secondary"><Clock className="w-3 h-3 mr-1"/> Queued</Badge>;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 border rounded-lg shadow-sm bg-white overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Merchant</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Items Found</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {receipts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center h-24 text-gray-500">
                No receipts uploaded yet.
              </TableCell>
            </TableRow>
          ) : (
            receipts.map((receipt) => (
              <TableRow key={receipt.id}>
                <TableCell className="font-medium">#{receipt.id}</TableCell>
                
                {/* Agar processing hai toh '...' dikhao, warna data */}
                <TableCell className="font-semibold">
                    {receipt.merchantName || <span className="text-gray-400">---</span>}
                </TableCell>
                
                <TableCell>
                    {receipt.receiptDate ? new Date(receipt.receiptDate).toLocaleDateString() : <span className="text-gray-400">---</span>}
                </TableCell>
                
                <TableCell className="text-green-600 font-bold">
                    {receipt.totalAmount ? `$${receipt.totalAmount}` : <span className="text-gray-400">---</span>}
                </TableCell>
                
                <TableCell>{getStatusBadge(receipt.status)}</TableCell>
                
                <TableCell>
                    {receipt.items && Array.isArray(receipt.items) ? receipt.items.length : 0} Items
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}