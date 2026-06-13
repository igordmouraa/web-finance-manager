"use client";

import React, { useState } from "react";
import { useFinance } from "@/context/FinanceContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AddFixedExpenseModal } from "@/components/modals/AddFixedExpenseModal";

export default function FixedExpensesPage() {
  const { fixedExpenses } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="pb-10">
      <header className="mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-background">Fixed Expenses</h1>
          <p className="mt-1 text-on-surface-variant">Control your recurring expenses.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <span className="material-symbols-outlined text-sm">event_repeat</span>
          Add Fixed Expense
        </Button>
      </header>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold border-b border-outline-variant">Title</th>
                <th className="px-6 py-4 font-semibold border-b border-outline-variant">Category</th>
                <th className="px-6 py-4 font-semibold border-b border-outline-variant">Due Day</th>
                <th className="px-6 py-4 font-semibold border-b border-outline-variant text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {fixedExpenses.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-on-surface-variant">
                    No fixed expenses found.
                  </td>
                </tr>
              ) : (
                fixedExpenses.map((expense) => (
                  <tr key={expense.id} className="hover:bg-surface-container-lowest transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center">
                          <span className="material-symbols-outlined text-sm">
                            receipt
                          </span>
                        </div>
                        <span className="font-medium text-on-background">{expense.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-surface-variant text-on-surface-variant rounded text-xs font-medium">
                        {expense.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant text-sm">
                      Day {expense.dueDate}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-on-background">
                      ${expense.amount.toFixed(2)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <AddFixedExpenseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
