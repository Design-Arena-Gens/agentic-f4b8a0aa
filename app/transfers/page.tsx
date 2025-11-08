import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { ArrowRight, DollarSign, Bitcoin } from "lucide-react";

const transferTypes = [
  { id: "fiat-fiat", label: "Fiat → Fiat", description: "Transfer between traditional currencies", from: "USD", to: "EUR" },
  { id: "crypto-crypto", label: "Crypto → Crypto", description: "Transfer between cryptocurrencies", from: "BTC", to: "ETH" },
  { id: "fiat-crypto", label: "Fiat → Crypto", description: "Convert fiat to cryptocurrency", from: "USD", to: "BTC" },
  { id: "crypto-fiat", label: "Crypto → Fiat", description: "Convert cryptocurrency to fiat", from: "BTC", to: "USD" },
];

export default function Transfers() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Header title="Transfers" />

        <div className="p-8">
          <div className="mx-auto max-w-4xl">
            <div className="border border-border">
              <div className="border-b border-border bg-secondary px-6 py-4">
                <h3 className="font-semibold">Select Transfer Type</h3>
              </div>

              <div className="grid grid-cols-2 gap-px border-b border-border bg-border p-4">
                {transferTypes.map((type) => (
                  <button
                    key={type.id}
                    className="border border-border bg-background p-6 text-left hover:bg-accent"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center border border-border bg-secondary">
                          {type.from.length === 3 ? <DollarSign className="h-6 w-6" /> : <Bitcoin className="h-6 w-6" />}
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground" />
                        <div className="flex h-12 w-12 items-center justify-center border border-border bg-secondary">
                          {type.to.length === 3 ? <DollarSign className="h-6 w-6" /> : <Bitcoin className="h-6 w-6" />}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="font-semibold">{type.label}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{type.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 border border-border">
              <div className="border-b border-border bg-secondary px-6 py-4">
                <h3 className="font-semibold">Transfer Details</h3>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">From</label>
                    <select className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                      <option>USD - US Dollar ($98,234.50)</option>
                      <option>EUR - Euro (€45,123.80)</option>
                      <option>BTC - Bitcoin (2.45 BTC)</option>
                      <option>ETH - Ethereum (15.8 ETH)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">To</label>
                    <select className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                      <option>EUR - Euro</option>
                      <option>GBP - British Pound</option>
                      <option>BTC - Bitcoin</option>
                      <option>ETH - Ethereum</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Amount</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="0.00"
                      className="w-full h-14 border border-border bg-background px-4 text-2xl font-mono focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      USD
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Available: $98,234.50</p>
                </div>

                <div className="border border-border bg-secondary p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Exchange Rate</span>
                    <span className="font-mono font-medium">1 USD = 0.92 EUR</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Transfer Fee</span>
                    <span className="font-mono font-medium">$2.50 (0.5%)</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                    <span className="font-semibold">You will receive</span>
                    <span className="text-xl font-semibold font-mono">~€0.00</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Beneficiary</label>
                  <select className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>Select beneficiary...</option>
                    <option>Acme Corp - **** 1234</option>
                    <option>Tech Solutions - **** 5678</option>
                    <option>Global Inc - **** 9012</option>
                  </select>
                  <button className="mt-2 text-sm font-medium hover:underline">+ Add new beneficiary</button>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Reference (Optional)</label>
                  <input
                    type="text"
                    placeholder="Payment reference or note"
                    className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button className="flex-1 h-12 border border-border bg-background text-sm font-medium hover:bg-accent">
                    Cancel
                  </button>
                  <button className="flex-1 h-12 border border-border bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90">
                    Review Transfer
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
