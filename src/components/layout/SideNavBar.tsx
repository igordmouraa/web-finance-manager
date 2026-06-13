"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SideNavBarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function SideNavBar({ isOpen, setIsOpen }: SideNavBarProps) {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: "space_dashboard" },
    { name: "Transactions", href: "/transactions", icon: "receipt_long" },
    { name: "Fixed Expenses", href: "/fixed-expenses", icon: "event_repeat" },
    { name: "AI Insights", href: "/insights", icon: "insights" },
    { name: "Banking", href: "/banking", icon: "account_balance" },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <nav 
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-surface shadow-md border-r border-outline-variant flex flex-col z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6 border-b border-outline-variant flex justify-between items-center">
          <h2 className="text-xl font-bold text-primary">Smart Finance</h2>
          <button className="md:hidden text-on-surface-variant" onClick={() => setIsOpen(false)}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="flex flex-col gap-2 p-4 flex-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href} 
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? "bg-primary-container text-on-primary-container" 
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
