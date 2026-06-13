"use client";

import React, { useState } from "react";
import { useFinance } from "@/context/FinanceContext";
import { AddTransactionModal } from "@/components/modals/AddTransactionModal";
import { AddFixedExpenseModal } from "@/components/modals/AddFixedExpenseModal";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  const { metrics, fixedExpenses } = useFinance();
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [isFixedModalOpen, setIsFixedModalOpen] = useState(false);

  return (
    <div className="pb-10">
      <header className="mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-background">Overview</h1>
          <p className="text-on-surface-variant mt-1">Welcome back, here is your financial summary.</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline"
            onClick={() => setIsFixedModalOpen(true)}
            className="flex-1 sm:flex-none"
          >
            <span className="material-symbols-outlined text-sm">event_repeat</span>
            <span className="hidden sm:inline">Add Fixed</span>
          </Button>
          <Button 
            onClick={() => setIsTxModalOpen(true)}
            className="flex-1 sm:flex-none"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Add Transaction
          </Button>
        </div>
      </header>

      {/* Metrics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Current Balance</CardTitle>
            <div className="p-2 bg-primary-container/20 rounded-lg">
              <span className="material-symbols-outlined text-primary text-lg">account_balance_wallet</span>
            </div>
          </CardHeader>
          <CardContent>${metrics.balance.toLocaleString('en-US', {minimumFractionDigits: 2})}</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Income</CardTitle>
            <div className="p-2 bg-secondary-container/30 rounded-lg">
              <span className="material-symbols-outlined text-secondary text-lg">payments</span>
            </div>
          </CardHeader>
          <CardContent>${metrics.totalIncome.toLocaleString('en-US', {minimumFractionDigits: 2})}</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Expenses</CardTitle>
            <div className="p-2 bg-error-container/20 rounded-lg">
              <span className="material-symbols-outlined text-error text-lg">shopping_cart</span>
            </div>
          </CardHeader>
          <CardContent>${metrics.totalExpenses.toLocaleString('en-US', {minimumFractionDigits: 2})}</CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fixed Expenses</CardTitle>
            <div className="p-2 bg-surface-variant rounded-lg">
              <span className="material-symbols-outlined text-primary text-lg">event_repeat</span>
            </div>
          </CardHeader>
          <CardContent>${metrics.totalFixedExpenses.toLocaleString('en-US', {minimumFractionDigits: 2})}</CardContent>
        </Card>
      </section>

      {/* Main Content Area */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mock Chart Area */}
        <Card className="lg:col-span-2 flex flex-col min-h-[400px]">
          <h2 className="text-xl font-bold text-on-background mb-6">Expenses Overview</h2>
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-outline-variant rounded-xl text-on-surface-variant">
            <div className="text-center">
              <span className="material-symbols-outlined text-4xl mb-2 opacity-50">pie_chart</span>
              <p>Dynamic Chart Placeholder</p>
              <p className="text-sm opacity-70">Will reflect Context data here</p>
            </div>
          </div>
        </Card>

        {/* Fixed Expenses List */}
        <Card className="flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-on-background">Upcoming Fixed</h2>
          </div>
          <div className="flex flex-col gap-4 flex-1">
            {fixedExpenses.length === 0 ? (
              <p className="text-on-surface-variant text-center py-8">No fixed expenses.</p>
            ) : (
              fixedExpenses.map((expense) => (
                <div key={expense.id} className="flex items-center justify-between p-3 hover:bg-surface-container-low rounded-lg transition-colors border border-transparent hover:border-outline-variant/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-sm">receipt_long</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-on-background">{expense.title}</h4>
                      <p className="text-xs text-on-surface-variant">Due Day: {expense.dueDate}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-on-background">${expense.amount.toFixed(2)}</span>
                </div>
              ))
            )}
          </div>
        </Card>
      </section>

      <AddTransactionModal isOpen={isTxModalOpen} onClose={() => setIsTxModalOpen(false)} />
      <AddFixedExpenseModal isOpen={isFixedModalOpen} onClose={() => setIsFixedModalOpen(false)} />
    </div>
  );
}
