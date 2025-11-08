"use client";

import { LayoutDashboard, ArrowLeftRight, Clock, Users, Wallet, Shield, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Transfers", href: "/transfers", icon: ArrowLeftRight },
  { name: "Activity", href: "/activity", icon: Clock },
  { name: "Beneficiaries", href: "/beneficiaries", icon: Users },
  { name: "Wallets", href: "/wallets", icon: Wallet },
  { name: "Compliance", href: "/compliance", icon: Shield },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-border bg-background">
      <div className="flex h-16 items-center border-b border-border px-6">
        <h1 className="text-xl font-semibold tracking-tight">PSP Platform</h1>
      </div>

      <nav className="flex-1 space-y-px p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 border border-border px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-foreground hover:bg-accent"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3 border border-border bg-secondary px-4 py-3">
          <div className="flex h-8 w-8 items-center justify-center border border-border bg-background">
            <span className="text-xs font-semibold">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">John Doe</p>
            <p className="text-xs text-muted-foreground truncate">john@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
