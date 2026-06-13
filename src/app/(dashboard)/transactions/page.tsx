"use client";

import React, { useState } from "react";
import { useFinance } from "@/context/FinanceContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AddTransactionModal } from "@/components/modals/AddTransactionModal";

export default function TransactionsPage() {
  const { transactions } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="pb-10">
      <header className="mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-on-background">Transactions</h1>
          <p className="mt-1 text-on-surface-variant">Manage your income and expenses.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <span className="material-symbols-outlined text-sm">add</span>
          Add Transaction
        </Button>
      </header>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-on-surface-variant text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold border-b border-outline-variant">Title</th>
                <th className="px-6 py-4 font-semibold border-b border-outline-variant">Category</th>
                <th className="px-6 py-4 font-semibold border-b border-outline-variant">Date</th>
                <th className="px-6 py-4 font-semibold border-b border-outline-variant">Source</th>
                <th className="px-6 py-4 font-semibold border-b border-outline-variant text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-on-surface-variant">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-surface-container-lowest transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          tx.type === 'income' ? 'bg-secondary-container/30 text-secondary' : 'bg-error-container/20 text-error'
                        }`}>
                          <span className="material-symbols-outlined text-sm">
                            {tx.type === 'income' ? 'arrow_downward' : 'arrow_upward'}
                          </span>
                        </div>
                        <span className="font-medium text-on-background">{tx.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-surface-variant text-on-surface-variant rounded text-xs font-medium">
                        {tx.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant text-sm">
                      {new Date(tx.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant text-sm">
                      {tx.source}
                    </td>
                    <td className={`px-6 py-4 text-right font-bold ${
                      tx.type === 'income' ? 'text-secondary' : 'text-on-background'
                    }`}>
                      {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
