"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFinance } from '@/context/FinanceContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { TransactionType } from '@/types/finance';

const schema = z.object({
  title: z.string().min(3, 'Title is required (min 3 chars)'),
  amount: z.coerce.number().positive('Amount must be positive'),
  type: z.enum(['income', 'expense'] as const),
  category: z.string().min(1, 'Category is required'),
  date: z.string().min(1, 'Date is required'),
  source: z.string().min(1, 'Payment source is required'),
});

type FormData = z.infer<typeof schema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function AddTransactionModal({ isOpen, onClose }: Props) {
  const { addTransaction } = useFinance();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
    }
  });

  if (!isOpen) return null;

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 600));
    
    addTransaction({
      title: data.title,
      amount: data.amount,
      type: data.type as TransactionType,
      category: data.category,
      date: new Date(data.date).toISOString(),
      source: data.source,
    });
    
    setIsSubmitting(false);
    setSuccess(true);
    
    setTimeout(() => {
      setSuccess(false);
      reset();
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-surface w-full max-w-lg rounded-2xl shadow-xl flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-outline-variant flex justify-between items-center">
          <h2 className="text-xl font-bold text-on-background">Add Transaction</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-background">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          {success ? (
            <div className="flex flex-col items-center justify-center py-8 text-primary">
              <span className="material-symbols-outlined text-6xl mb-4">check_circle</span>
              <p className="text-lg font-bold">Transaction Added Successfully!</p>
            </div>
          ) : (
            <form id="tx-form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" value="expense" {...register('type')} className="accent-primary" />
                  <span className="text-on-background">Expense</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" value="income" {...register('type')} className="accent-primary" />
                  <span className="text-on-background">Income</span>
                </label>
              </div>
              
              <Input label="Title" {...register('title')} error={errors.title?.message} placeholder="e.g. Grocery Shop" />
              
              <div className="flex gap-4 flex-col sm:flex-row">
                <Input label="Amount ($)" type="number" step="0.01" {...register('amount')} error={errors.amount?.message} placeholder="0.00" />
                <Input label="Date" type="date" {...register('date')} error={errors.date?.message} />
              </div>
              
              <div className="flex gap-4 flex-col sm:flex-row">
                <div className="flex flex-col gap-1 w-full">
                  <label className="text-sm font-medium text-on-surface-variant">Category</label>
                  <select {...register('category')} className="w-full p-3 border border-outline-variant rounded-lg bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="">Select...</option>
                    <option value="Housing">Housing</option>
                    <option value="Food">Food</option>
                    <option value="Transport">Transport</option>
                    <option value="Leisure">Leisure</option>
                    <option value="Salary">Salary</option>
                    <option value="Others">Others</option>
                  </select>
                  {errors.category && <span className="text-xs text-error">{errors.category.message}</span>}
                </div>
                
                <Input label="Payment Source" {...register('source')} error={errors.source?.message} placeholder="e.g. Credit Card" />
              </div>
            </form>
          )}
        </div>
        
        {!success && (
          <div className="p-6 border-t border-outline-variant flex justify-end gap-3 bg-surface-container-lowest rounded-b-2xl">
            <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
            <Button variant="primary" form="tx-form" type="submit" isLoading={isSubmitting}>Save</Button>
          </div>
        )}
      </div>
    </div>
  );
}
