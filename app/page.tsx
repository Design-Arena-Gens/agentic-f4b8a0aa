import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, DollarSign, Bitcoin } from "lucide-react";

const stats = [
  { label: "Total Balance", value: "$124,563.21", change: "+12.5%", trend: "up" },
  { label: "Available", value: "$98,234.50", change: "+8.2%", trend: "up" },
  { label: "Pending", value: "$26,328.71", change: "-3.1%", trend: "down" },
  { label: "Monthly Volume", value: "$1,234,567.89", change: "+24.8%", trend: "up" },
];

const recentTransactions = [
  { id: "TXN-001", type: "sent", amount: "$5,000.00", currency: "USD", recipient: "Acme Corp", date: "2025-11-08", status: "completed" },
  { id: "TXN-002", type: "received", amount: "0.5 BTC", currency: "BTC", recipient: "John Smith", date: "2025-11-08", status: "completed" },
  { id: "TXN-003", type: "sent", amount: "$2,500.00", currency: "USD", recipient: "Tech Solutions", date: "2025-11-07", status: "pending" },
  { id: "TXN-004", type: "conversion", amount: "$10,000.00", currency: "USD→BTC", recipient: "Internal", date: "2025-11-07", status: "completed" },
  { id: "TXN-005", type: "received", amount: "$15,000.00", currency: "USD", recipient: "Global Inc", date: "2025-11-06", status: "completed" },
];

const wallets = [
  { currency: "USD", balance: "$98,234.50", icon: DollarSign },
  { currency: "EUR", balance: "€45,123.80", icon: DollarSign },
  { currency: "BTC", balance: "2.45 BTC", icon: Bitcoin },
  { currency: "ETH", balance: "15.8 ETH", icon: Bitcoin },
];

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Header title="Dashboard" />

        <div className="p-8">
          <div className="grid grid-cols-4 gap-px border border-border bg-border">
            {stats.map((stat, index) => (
              <div key={index} className="bg-background p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="mt-2 text-3xl font-semibold tracking-tight">{stat.value}</p>
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {stat.trend === "up" ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    {stat.change}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-8">
            <div className="col-span-2">
              <div className="border border-border">
                <div className="border-b border-border bg-secondary px-6 py-4">
                  <h3 className="font-semibold">Recent Transactions</h3>
                </div>

                <div className="divide-y divide-border">
                  {recentTransactions.map((txn) => (
                    <div key={txn.id} className="flex items-center justify-between px-6 py-4 hover:bg-accent">
                      <div className="flex items-center gap-4">
                        <div className={`flex h-10 w-10 items-center justify-center border border-border ${
                          txn.type === "received" ? "bg-green-50" : txn.type === "sent" ? "bg-red-50" : "bg-blue-50"
                        }`}>
                          {txn.type === "received" ? (
                            <ArrowDownLeft className="h-5 w-5 text-green-600" />
                          ) : txn.type === "sent" ? (
                            <ArrowUpRight className="h-5 w-5 text-red-600" />
                          ) : (
                            <ArrowUpRight className="h-5 w-5 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{txn.recipient}</p>
                          <p className="text-sm text-muted-foreground">{txn.id} · {txn.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold font-mono">{txn.amount}</p>
                        <p className="text-sm text-muted-foreground uppercase">{txn.currency}</p>
                      </div>
                      <div>
                        <span className={`border border-border px-3 py-1 text-xs font-medium uppercase ${
                          txn.status === "completed" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                        }`}>
                          {txn.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border bg-secondary px-6 py-3">
                  <button className="text-sm font-medium hover:underline">View all transactions →</button>
                </div>
              </div>
            </div>

            <div className="col-span-1">
              <div className="border border-border">
                <div className="border-b border-border bg-secondary px-6 py-4">
                  <h3 className="font-semibold">Wallets</h3>
                </div>

                <div className="divide-y divide-border">
                  {wallets.map((wallet) => (
                    <div key={wallet.currency} className="flex items-center justify-between px-6 py-4 hover:bg-accent">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center border border-border bg-secondary">
                          <wallet.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">{wallet.currency}</p>
                          <p className="text-sm text-muted-foreground font-mono">{wallet.balance}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border p-4">
                  <button className="w-full border border-border bg-primary py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                    Add Wallet
                  </button>
                </div>
              </div>

              <div className="mt-6 border border-border">
                <div className="border-b border-border bg-secondary px-6 py-4">
                  <h3 className="font-semibold">Quick Actions</h3>
                </div>

                <div className="divide-y divide-border">
                  <button className="w-full px-6 py-4 text-left hover:bg-accent">
                    <p className="font-medium">Send Money</p>
                    <p className="text-sm text-muted-foreground">Transfer to beneficiary</p>
                  </button>
                  <button className="w-full px-6 py-4 text-left hover:bg-accent">
                    <p className="font-medium">Convert Currency</p>
                    <p className="text-sm text-muted-foreground">Fiat ↔ Crypto</p>
                  </button>
                  <button className="w-full px-6 py-4 text-left hover:bg-accent">
                    <p className="font-medium">Add Beneficiary</p>
                    <p className="text-sm text-muted-foreground">Save recipient details</p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
