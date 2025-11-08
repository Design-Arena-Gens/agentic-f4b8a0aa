import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { DollarSign, Bitcoin, TrendingUp, TrendingDown, Plus, Eye, EyeOff } from "lucide-react";

const wallets = [
  {
    currency: "USD",
    name: "US Dollar",
    balance: "98,234.50",
    symbol: "$",
    available: "95,000.00",
    pending: "3,234.50",
    change24h: "+2.3%",
    trend: "up",
    icon: DollarSign,
    type: "fiat"
  },
  {
    currency: "EUR",
    name: "Euro",
    balance: "45,123.80",
    symbol: "€",
    available: "43,500.00",
    pending: "1,623.80",
    change24h: "+1.8%",
    trend: "up",
    icon: DollarSign,
    type: "fiat"
  },
  {
    currency: "BTC",
    name: "Bitcoin",
    balance: "2.45678901",
    symbol: "BTC",
    available: "2.40000000",
    pending: "0.05678901",
    change24h: "-3.2%",
    trend: "down",
    icon: Bitcoin,
    type: "crypto",
    network: "Bitcoin Network",
    address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
  },
  {
    currency: "ETH",
    name: "Ethereum",
    balance: "15.83456789",
    symbol: "ETH",
    available: "15.50000000",
    pending: "0.33456789",
    change24h: "+5.7%",
    trend: "up",
    icon: Bitcoin,
    type: "crypto",
    network: "Ethereum Mainnet",
    address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
  },
  {
    currency: "GBP",
    name: "British Pound",
    balance: "12,500.00",
    symbol: "£",
    available: "12,500.00",
    pending: "0.00",
    change24h: "+0.5%",
    trend: "up",
    icon: DollarSign,
    type: "fiat"
  },
];

export default function Wallets() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Header title="Wallets" />

        <div className="p-8">
          <div className="mb-8 grid grid-cols-4 gap-px border border-border bg-border">
            <div className="bg-background p-6">
              <p className="text-sm text-muted-foreground">Total Portfolio Value</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">$234,567.89</p>
              <div className="mt-2 flex items-center gap-1 text-sm font-medium text-green-600">
                <TrendingUp className="h-4 w-4" />
                +8.2%
              </div>
            </div>
            <div className="bg-background p-6">
              <p className="text-sm text-muted-foreground">Total Fiat</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">$155,858.30</p>
              <p className="mt-2 text-sm text-muted-foreground">3 currencies</p>
            </div>
            <div className="bg-background p-6">
              <p className="text-sm text-muted-foreground">Total Crypto</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">$78,709.59</p>
              <p className="mt-2 text-sm text-muted-foreground">2 currencies</p>
            </div>
            <div className="bg-background p-6">
              <p className="text-sm text-muted-foreground">24h Change</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">+$18,234.56</p>
              <div className="mt-2 flex items-center gap-1 text-sm font-medium text-green-600">
                <TrendingUp className="h-4 w-4" />
                +8.2%
              </div>
            </div>
          </div>

          <div className="border border-border">
            <div className="flex items-center justify-between border-b border-border bg-secondary px-6 py-4">
              <h3 className="font-semibold">Your Wallets</h3>
              <button className="flex items-center gap-2 border border-border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                <Plus className="h-4 w-4" />
                Add Wallet
              </button>
            </div>

            <div className="divide-y divide-border">
              {wallets.map((wallet) => (
                <div key={wallet.currency} className="p-6 hover:bg-accent">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 items-center justify-center border border-border bg-secondary">
                        <wallet.icon className="h-7 w-7" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h4 className="text-lg font-semibold">{wallet.name}</h4>
                          <span className="border border-border bg-secondary px-2 py-1 text-xs font-medium uppercase">
                            {wallet.currency}
                          </span>
                        </div>
                        <p className="mt-1 text-2xl font-semibold font-mono">
                          {wallet.symbol !== "BTC" && wallet.symbol !== "ETH" && wallet.symbol}
                          {wallet.balance} {(wallet.symbol === "BTC" || wallet.symbol === "ETH") && wallet.symbol}
                        </p>
                        <div className={`mt-2 flex items-center gap-1 text-sm font-medium ${
                          wallet.trend === "up" ? "text-green-600" : "text-red-600"
                        }`}>
                          {wallet.trend === "up" ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                          {wallet.change24h} (24h)
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
                        Deposit
                      </button>
                      <button className="border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
                        Withdraw
                      </button>
                      <button className="border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
                        Transfer
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4 border-t border-border pt-4">
                    <div className="border border-border bg-secondary p-4">
                      <p className="text-sm text-muted-foreground">Available Balance</p>
                      <p className="mt-1 font-mono font-semibold">
                        {wallet.symbol !== "BTC" && wallet.symbol !== "ETH" && wallet.symbol}
                        {wallet.available} {(wallet.symbol === "BTC" || wallet.symbol === "ETH") && wallet.symbol}
                      </p>
                    </div>
                    <div className="border border-border bg-secondary p-4">
                      <p className="text-sm text-muted-foreground">Pending</p>
                      <p className="mt-1 font-mono font-semibold">
                        {wallet.symbol !== "BTC" && wallet.symbol !== "ETH" && wallet.symbol}
                        {wallet.pending} {(wallet.symbol === "BTC" || wallet.symbol === "ETH") && wallet.symbol}
                      </p>
                    </div>
                  </div>

                  {wallet.type === "crypto" && wallet.address && (
                    <div className="mt-4 border-t border-border pt-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground">Network</p>
                          <p className="mt-1 text-sm font-medium">{wallet.network}</p>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground">Wallet Address</p>
                          <div className="mt-1 flex items-center gap-2">
                            <p className="font-mono text-sm">{wallet.address.slice(0, 20)}...</p>
                            <button className="border border-border bg-background px-3 py-1 text-xs font-medium hover:bg-accent">
                              Copy
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
