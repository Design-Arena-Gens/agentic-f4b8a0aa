import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { ArrowUpRight, ArrowDownLeft, Filter, Download } from "lucide-react";

const transactions = [
  { id: "TXN-001", type: "sent", amount: "$5,000.00", currency: "USD", recipient: "Acme Corp", date: "2025-11-08", time: "14:32", status: "completed", fee: "$25.00" },
  { id: "TXN-002", type: "received", amount: "0.5 BTC", currency: "BTC", recipient: "John Smith", date: "2025-11-08", time: "12:15", status: "completed", fee: "$0.00" },
  { id: "TXN-003", type: "sent", amount: "$2,500.00", currency: "USD", recipient: "Tech Solutions", date: "2025-11-07", time: "18:45", status: "pending", fee: "$12.50" },
  { id: "TXN-004", type: "conversion", amount: "$10,000.00", currency: "USD→BTC", recipient: "Internal", date: "2025-11-07", time: "10:22", status: "completed", fee: "$50.00" },
  { id: "TXN-005", type: "received", amount: "$15,000.00", currency: "USD", recipient: "Global Inc", date: "2025-11-06", time: "09:30", status: "completed", fee: "$0.00" },
  { id: "TXN-006", type: "sent", amount: "1.2 ETH", currency: "ETH", recipient: "Crypto Exchange", date: "2025-11-06", time: "16:20", status: "completed", fee: "0.002 ETH" },
  { id: "TXN-007", type: "received", amount: "€5,500.00", currency: "EUR", recipient: "European Client", date: "2025-11-05", time: "11:45", status: "completed", fee: "$0.00" },
  { id: "TXN-008", type: "sent", amount: "$8,200.00", currency: "USD", recipient: "Vendor Ltd", date: "2025-11-05", time: "14:10", status: "failed", fee: "$0.00" },
  { id: "TXN-009", type: "conversion", amount: "€3,000.00", currency: "EUR→USD", recipient: "Internal", date: "2025-11-04", time: "13:55", status: "completed", fee: "€15.00" },
  { id: "TXN-010", type: "received", amount: "$25,000.00", currency: "USD", recipient: "Corporate Account", date: "2025-11-04", time: "08:30", status: "completed", fee: "$0.00" },
];

export default function Activity() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Header title="Activity" />

        <div className="p-8">
          <div className="border border-border">
            <div className="flex items-center justify-between border-b border-border bg-secondary px-6 py-4">
              <h3 className="font-semibold">Transaction History</h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
                  <Filter className="h-4 w-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
                  <Download className="h-4 w-4" />
                  Export
                </button>
              </div>
            </div>

            <div className="border-b border-border bg-secondary p-4">
              <div className="grid grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wider">Status</label>
                  <select className="w-full h-10 border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>All</option>
                    <option>Completed</option>
                    <option>Pending</option>
                    <option>Failed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wider">Type</label>
                  <select className="w-full h-10 border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>All</option>
                    <option>Sent</option>
                    <option>Received</option>
                    <option>Conversion</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wider">Currency</label>
                  <select className="w-full h-10 border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>All</option>
                    <option>USD</option>
                    <option>EUR</option>
                    <option>BTC</option>
                    <option>ETH</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wider">Date From</label>
                  <input
                    type="date"
                    className="w-full h-10 border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2 text-muted-foreground uppercase tracking-wider">Date To</label>
                  <input
                    type="date"
                    className="w-full h-10 border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-secondary">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Transaction ID</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Type</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Recipient/Sender</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Fee</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Date & Time</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {transactions.map((txn) => (
                    <tr key={txn.id} className="hover:bg-accent">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-8 w-8 items-center justify-center border border-border ${
                            txn.type === "received" ? "bg-green-50" : txn.type === "sent" ? "bg-red-50" : "bg-blue-50"
                          }`}>
                            {txn.type === "received" ? (
                              <ArrowDownLeft className="h-4 w-4 text-green-600" />
                            ) : txn.type === "sent" ? (
                              <ArrowUpRight className="h-4 w-4 text-red-600" />
                            ) : (
                              <ArrowUpRight className="h-4 w-4 text-blue-600" />
                            )}
                          </div>
                          <span className="font-mono text-sm font-medium">{txn.id}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm capitalize">{txn.type}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm">{txn.recipient}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-mono text-sm font-semibold">{txn.amount}</p>
                          <p className="text-xs text-muted-foreground uppercase">{txn.currency}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-muted-foreground">{txn.fee}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm">{txn.date}</p>
                          <p className="text-xs text-muted-foreground">{txn.time}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`border border-border px-3 py-1 text-xs font-medium uppercase ${
                          txn.status === "completed" ? "bg-green-50 text-green-700" :
                          txn.status === "pending" ? "bg-yellow-50 text-yellow-700" :
                          "bg-red-50 text-red-700"
                        }`}>
                          {txn.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t border-border bg-secondary px-6 py-4">
              <p className="text-sm text-muted-foreground">Showing 1-10 of 247 transactions</p>
              <div className="flex gap-2">
                <button className="border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
                  Previous
                </button>
                <button className="border border-border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
