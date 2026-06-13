"use client";

import { useState } from "react";
import { FinanceProvider } from "@/context/FinanceContext";
import { SideNavBar } from "@/components/layout/SideNavBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <FinanceProvider>
      <div className="min-h-screen flex bg-background text-on-background w-full">
        <SideNavBar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        
        <main className="flex-1 flex flex-col min-w-0">
          {/* Mobile Header */}
          <header className="md:hidden flex items-center justify-between p-4 bg-surface border-b border-outline-variant sticky top-0 z-30">
            <h1 className="text-xl font-bold text-primary">Smart Finance</h1>
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </header>
          
          <div className="p-4 md:p-8 flex-1 overflow-x-hidden">
            {children}
          </div>
        </main>
      </div>
    </FinanceProvider>
  );
}
