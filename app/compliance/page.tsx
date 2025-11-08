import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { CheckCircle2, AlertCircle, Clock, Upload, FileText } from "lucide-react";

const verificationSteps = [
  {
    id: 1,
    title: "Personal Information",
    description: "Basic details and contact information",
    status: "completed",
    completedDate: "2025-10-15"
  },
  {
    id: 2,
    title: "Identity Verification",
    description: "Government-issued ID document",
    status: "completed",
    completedDate: "2025-10-15"
  },
  {
    id: 3,
    title: "Proof of Address",
    description: "Utility bill or bank statement",
    status: "pending",
    completedDate: null
  },
  {
    id: 4,
    title: "Source of Funds",
    description: "Document showing source of income",
    status: "not_started",
    completedDate: null
  },
];

const documents = [
  { id: 1, name: "Passport.pdf", type: "Identity Document", uploaded: "2025-10-15", status: "approved" },
  { id: 2, name: "Selfie.jpg", type: "Identity Verification", uploaded: "2025-10-15", status: "approved" },
  { id: 3, name: "UtilityBill.pdf", type: "Proof of Address", uploaded: "2025-10-28", status: "under_review" },
];

export default function Compliance() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Header title="Compliance & KYC" />

        <div className="p-8">
          <div className="mb-8 border border-border">
            <div className="flex items-center justify-between border-b border-border bg-secondary px-6 py-4">
              <div>
                <h3 className="font-semibold">Verification Status</h3>
                <p className="mt-1 text-sm text-muted-foreground">Complete all steps to unlock full platform features</p>
              </div>
              <div className="flex items-center gap-2 border border-border bg-yellow-50 px-4 py-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <span className="font-medium text-yellow-900">Verification In Progress</span>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {verificationSteps.map((step, index) => (
                  <div key={step.id} className="flex items-start gap-4 border border-border bg-background p-4">
                    <div className="flex h-10 w-10 items-center justify-center border border-border bg-secondary">
                      {step.status === "completed" ? (
                        <CheckCircle2 className="h-6 w-6 text-green-600" />
                      ) : step.status === "pending" ? (
                        <Clock className="h-6 w-6 text-yellow-600" />
                      ) : (
                        <span className="font-semibold text-muted-foreground">{index + 1}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{step.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                      {step.completedDate && (
                        <p className="mt-2 text-xs text-muted-foreground">Completed on {step.completedDate}</p>
                      )}
                    </div>
                    <div>
                      {step.status === "completed" ? (
                        <span className="border border-border bg-green-50 px-3 py-1 text-xs font-medium uppercase text-green-700">
                          Completed
                        </span>
                      ) : step.status === "pending" ? (
                        <button className="border border-border bg-yellow-50 px-4 py-2 text-sm font-medium text-yellow-900 hover:bg-yellow-100">
                          Under Review
                        </button>
                      ) : (
                        <button className="border border-border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                          Start
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="border border-border">
              <div className="border-b border-border bg-secondary px-6 py-4">
                <h3 className="font-semibold">Uploaded Documents</h3>
              </div>

              <div className="divide-y divide-border">
                {documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between px-6 py-4 hover:bg-accent">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center border border-border bg-secondary">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-sm text-muted-foreground">{doc.type} · Uploaded {doc.uploaded}</p>
                      </div>
                    </div>
                    <span className={`border border-border px-3 py-1 text-xs font-medium uppercase ${
                      doc.status === "approved" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                    }`}>
                      {doc.status === "approved" ? "Approved" : "Under Review"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border p-4">
                <button className="flex w-full items-center justify-center gap-2 border border-border bg-background py-3 text-sm font-medium hover:bg-accent">
                  <Upload className="h-4 w-4" />
                  Upload Document
                </button>
              </div>
            </div>

            <div className="border border-border">
              <div className="border-b border-border bg-secondary px-6 py-4">
                <h3 className="font-semibold">Upload New Document</h3>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Document Type</label>
                  <select className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option>Select document type...</option>
                    <option>Proof of Address</option>
                    <option>Bank Statement</option>
                    <option>Source of Funds</option>
                    <option>Business Registration</option>
                    <option>Tax Return</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Upload File</label>
                  <div className="flex h-32 items-center justify-center border-2 border-dashed border-border bg-secondary hover:bg-accent cursor-pointer">
                    <div className="text-center">
                      <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="mt-2 text-sm font-medium">Click to upload or drag and drop</p>
                      <p className="mt-1 text-xs text-muted-foreground">PDF, JPG, PNG up to 10MB</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Notes (Optional)</label>
                  <textarea
                    rows={4}
                    placeholder="Add any additional information about this document"
                    className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <button className="w-full border border-border bg-primary py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                  Upload Document
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 border border-border">
            <div className="border-b border-border bg-secondary px-6 py-4">
              <h3 className="font-semibold">Transaction Limits</h3>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="border border-border bg-secondary p-4">
                  <p className="text-sm text-muted-foreground">Daily Limit</p>
                  <p className="mt-2 text-2xl font-semibold">$10,000</p>
                  <div className="mt-3">
                    <div className="h-2 border border-border bg-background">
                      <div className="h-full bg-primary" style={{ width: "45%" }}></div>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">$4,500 used today</p>
                  </div>
                </div>

                <div className="border border-border bg-secondary p-4">
                  <p className="text-sm text-muted-foreground">Monthly Limit</p>
                  <p className="mt-2 text-2xl font-semibold">$100,000</p>
                  <div className="mt-3">
                    <div className="h-2 border border-border bg-background">
                      <div className="h-full bg-primary" style={{ width: "62%" }}></div>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">$62,000 used this month</p>
                  </div>
                </div>

                <div className="border border-border bg-secondary p-4">
                  <p className="text-sm text-muted-foreground">Annual Limit</p>
                  <p className="mt-2 text-2xl font-semibold">$500,000</p>
                  <div className="mt-3">
                    <div className="h-2 border border-border bg-background">
                      <div className="h-full bg-primary" style={{ width: "28%" }}></div>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">$140,000 used this year</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 border border-border bg-blue-50 p-4">
                <p className="text-sm text-blue-900">
                  <strong>Increase your limits:</strong> Complete all verification steps to unlock higher transaction limits and access premium features.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
