import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { User, Bell, Lock, CreditCard, Globe, Shield } from "lucide-react";

export default function Settings() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Header title="Settings" />

        <div className="p-8">
          <div className="grid grid-cols-4 gap-8">
            <div className="col-span-1">
              <div className="border border-border">
                <div className="border-b border-border bg-secondary px-4 py-3">
                  <h3 className="font-semibold text-sm">Settings Menu</h3>
                </div>
                <nav className="divide-y divide-border">
                  <button className="flex w-full items-center gap-3 bg-primary px-4 py-3 text-left text-sm font-medium text-primary-foreground">
                    <User className="h-4 w-4" />
                    Profile
                  </button>
                  <button className="flex w-full items-center gap-3 bg-background px-4 py-3 text-left text-sm font-medium hover:bg-accent">
                    <Bell className="h-4 w-4" />
                    Notifications
                  </button>
                  <button className="flex w-full items-center gap-3 bg-background px-4 py-3 text-left text-sm font-medium hover:bg-accent">
                    <Lock className="h-4 w-4" />
                    Security
                  </button>
                  <button className="flex w-full items-center gap-3 bg-background px-4 py-3 text-left text-sm font-medium hover:bg-accent">
                    <CreditCard className="h-4 w-4" />
                    Payment Methods
                  </button>
                  <button className="flex w-full items-center gap-3 bg-background px-4 py-3 text-left text-sm font-medium hover:bg-accent">
                    <Globe className="h-4 w-4" />
                    Preferences
                  </button>
                  <button className="flex w-full items-center gap-3 bg-background px-4 py-3 text-left text-sm font-medium hover:bg-accent">
                    <Shield className="h-4 w-4" />
                    Privacy
                  </button>
                </nav>
              </div>
            </div>

            <div className="col-span-3 space-y-8">
              <div className="border border-border">
                <div className="border-b border-border bg-secondary px-6 py-4">
                  <h3 className="font-semibold">Profile Information</h3>
                </div>

                <div className="p-6 space-y-6">
                  <div className="flex items-center gap-6 pb-6 border-b border-border">
                    <div className="flex h-24 w-24 items-center justify-center border border-border bg-secondary">
                      <User className="h-12 w-12" />
                    </div>
                    <div>
                      <button className="border border-border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                        Change Photo
                      </button>
                      <p className="mt-2 text-xs text-muted-foreground">JPG, PNG up to 5MB</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">First Name</label>
                      <input
                        type="text"
                        defaultValue="John"
                        className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Last Name</label>
                      <input
                        type="text"
                        defaultValue="Doe"
                        className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address</label>
                      <input
                        type="email"
                        defaultValue="john@example.com"
                        className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number</label>
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>

                    <div className="col-span-2">
                      <label className="block text-sm font-medium mb-2">Address</label>
                      <input
                        type="text"
                        defaultValue="123 Main Street, San Francisco, CA 94105"
                        className="w-full h-12 border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button className="border border-border bg-background px-6 py-3 text-sm font-medium hover:bg-accent">
                      Cancel
                    </button>
                    <button className="border border-border bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>

              <div className="border border-border">
                <div className="border-b border-border bg-secondary px-6 py-4">
                  <h3 className="font-semibold">Security Settings</h3>
                </div>

                <div className="divide-y divide-border">
                  <div className="flex items-center justify-between p-6">
                    <div>
                      <h4 className="font-medium">Two-Factor Authentication</h4>
                      <p className="mt-1 text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                    </div>
                    <button className="border border-border bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
                      Enabled
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-6">
                    <div>
                      <h4 className="font-medium">Password</h4>
                      <p className="mt-1 text-sm text-muted-foreground">Last changed 30 days ago</p>
                    </div>
                    <button className="border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
                      Change Password
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-6">
                    <div>
                      <h4 className="font-medium">Active Sessions</h4>
                      <p className="mt-1 text-sm text-muted-foreground">Manage devices where you're currently logged in</p>
                    </div>
                    <button className="border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
                      Manage Sessions
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-6">
                    <div>
                      <h4 className="font-medium">Login Notifications</h4>
                      <p className="mt-1 text-sm text-muted-foreground">Get notified when your account is accessed</p>
                    </div>
                    <button className="border border-border bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
                      Enabled
                    </button>
                  </div>
                </div>
              </div>

              <div className="border border-border">
                <div className="border-b border-border bg-secondary px-6 py-4">
                  <h3 className="font-semibold">Notification Preferences</h3>
                </div>

                <div className="divide-y divide-border">
                  <div className="flex items-center justify-between p-6">
                    <div>
                      <h4 className="font-medium">Email Notifications</h4>
                      <p className="mt-1 text-sm text-muted-foreground">Receive email updates about your transactions</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 border border-border bg-background peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6">
                    <div>
                      <h4 className="font-medium">SMS Notifications</h4>
                      <p className="mt-1 text-sm text-muted-foreground">Get text messages for important account activity</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 border border-border bg-background peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-6">
                    <div>
                      <h4 className="font-medium">Marketing Communications</h4>
                      <p className="mt-1 text-sm text-muted-foreground">Receive updates about new features and promotions</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 border border-border bg-background peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
