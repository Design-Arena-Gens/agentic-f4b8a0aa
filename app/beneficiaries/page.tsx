import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Plus, MoreVertical, Building2, User } from "lucide-react";

const beneficiaries = [
  { id: 1, name: "Acme Corp", type: "business", account: "**** 1234", currency: "USD", bank: "Chase Bank", added: "2025-10-15" },
  { id: 2, name: "Tech Solutions Ltd", type: "business", account: "**** 5678", currency: "EUR", bank: "Deutsche Bank", added: "2025-09-22" },
  { id: 3, name: "Global Inc", type: "business", account: "**** 9012", currency: "USD", bank: "Bank of America", added: "2025-09-10" },
  { id: 4, name: "John Smith", type: "individual", account: "0x7a8f...3d2e", currency: "BTC", bank: "Bitcoin Network", added: "2025-08-30" },
  { id: 5, name: "Vendor Ltd", type: "business", account: "**** 3456", currency: "GBP", bank: "Barclays", added: "2025-08-15" },
  { id: 6, name: "Sarah Johnson", type: "individual", account: "0x9b4c...7f1a", currency: "ETH", bank: "Ethereum Network", added: "2025-07-28" },
  { id: 7, name: "European Client SA", type: "business", account: "**** 7890", currency: "EUR", bank: "BNP Paribas", added: "2025-07-12" },
  { id: 8, name: "Crypto Exchange", type: "business", account: "0x2e5d...8c9b", currency: "ETH", bank: "Ethereum Network", added: "2025-06-20" },
];

export default function Beneficiaries() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Header title="Beneficiaries" />

        <div className="p-8">
          <div className="border border-border">
            <div className="flex items-center justify-between border-b border-border bg-secondary px-6 py-4">
              <h3 className="font-semibold">Saved Beneficiaries</h3>
              <button className="flex items-center gap-2 border border-border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                <Plus className="h-4 w-4" />
                Add Beneficiary
              </button>
            </div>

            <div className="grid grid-cols-3 gap-px bg-border">
              {beneficiaries.map((beneficiary) => (
                <div key={beneficiary.id} className="bg-background p-6 hover:bg-accent">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 items-center justify-center border border-border bg-secondary">
                        {beneficiary.type === "business" ? (
                          <Building2 className="h-6 w-6" />
                        ) : (
                          <User className="h-6 w-6" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold">{beneficiary.name}</h4>
                        <p className="mt-1 text-sm text-muted-foreground capitalize">{beneficiary.type}</p>
                      </div>
                    </div>
                    <button className="flex h-8 w-8 items-center justify-center border border-border hover:bg-accent">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-border pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Account</span>
                      <span className="font-mono font-medium">{beneficiary.account}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Currency</span>
                      <span className="font-medium">{beneficiary.currency}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Bank</span>
                      <span className="font-medium">{beneficiary.bank}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Added</span>
                      <span className="font-medium">{beneficiary.added}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2 border-t border-border pt-4">
                    <button className="flex-1 border border-border bg-background py-2 text-sm font-medium hover:bg-accent">
                      Edit
                    </button>
                    <button className="flex-1 border border-border bg-primary py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                      Send Money
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-secondary px-6 py-4">
              <p className="text-sm text-muted-foreground">Showing {beneficiaries.length} beneficiaries</p>
            </div>
          </div>

          <div className="mt-8 border border-border">
            <div className="border-b border-border bg-secondary px-6 py-4">
              <h3 className="font-semibold">Add New Beneficiary</h3>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Beneficiary Type</label>
                  <select className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>Individual</option>
                    <option>Business</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Currency</label>
                  <select className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>USD - US Dollar</option>
                    <option>EUR - Euro</option>
                    <option>GBP - British Pound</option>
                    <option>BTC - Bitcoin</option>
                    <option>ETH - Ethereum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Full Name / Business Name</label>
                  <input
                    type="text"
                    placeholder="Enter name"
                    className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Account Number / Wallet Address</label>
                  <input
                    type="text"
                    placeholder="Enter account details"
                    className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Bank Name / Network</label>
                  <input
                    type="text"
                    placeholder="Enter bank or network"
                    className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">SWIFT / BIC Code (Optional)</label>
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button className="flex-1 h-12 border border-border bg-background text-sm font-medium hover:bg-accent">
                  Cancel
                </button>
                <button className="flex-1 h-12 border border-border bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90">
                  Save Beneficiary
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
