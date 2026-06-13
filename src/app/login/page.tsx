"use client";

import React, { useState } from 'react';
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '@/components/ui/Input';

const loginSchema = z.object({
  email: z.string().min(1, 'E-mail is required').email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async () => {
    setIsSubmitting(true);
    // Simulate auth delay
    await new Promise(r => setTimeout(r, 800));
    setIsSubmitting(false);
    
    // Redirect on success
    router.push('/dashboard');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex items-center justify-center p-margin-mobile relative overflow-hidden">
      {/* Ambient Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-surface-variant rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute top-3/4 right-[-10%] w-1/3 h-1/3 bg-primary-container rounded-full blur-[120px] opacity-20"></div>
      </div>
      
      {/* Main Authentication Container */}
      <main className="w-full max-w-[440px] z-10 relative">
        {/* Brand Header */}
        <div className="text-center mb-space-xl">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary-container text-on-primary-container mb-space-md shadow-md">
            <span className="material-symbols-outlined text-4xl" data-icon="account_balance">account_balance</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Finance-Management</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">Sophisticated Advisor</p>
        </div>
        
        {/* Auth Card */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.03)] p-space-xl">
          {/* Toggle Tabs */}
          <div className="flex border-b border-outline-variant mb-space-xl relative">
            <button 
              type="button"
              onClick={() => setTab('signin')}
              className={`flex-1 pb-space-sm font-label-md text-label-md transition-colors text-center ${tab === 'signin' ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Sign In
            </button>
            <button 
              type="button"
              onClick={() => setTab('signup')}
              className={`flex-1 pb-space-sm font-label-md text-label-md transition-colors text-center ${tab === 'signup' ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Create Account
            </button>
          </div>
          
          {/* Sign In Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-space-md block">
            <div className="space-y-space-sm">
              <Input 
                label="Email Address"
                icon="mail"
                type="email" 
                placeholder="name@company.com" 
                {...register('email')} 
                error={errors.email?.message} 
              />
            </div>
            <div className="space-y-space-sm">
              <div className="flex justify-between items-center">
                <label className="font-label-md text-label-md text-on-surface block" htmlFor="password-signin">Password</label>
                <Link href="#" className="font-label-sm text-label-sm text-primary hover:underline">Forgot password?</Link>
              </div>
              <Input 
                id="password-signin"
                icon="lock"
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                {...register('password')} 
                error={errors.password?.message} 
                rightNode={
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-outline hover:text-on-surface focus:outline-none flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                }
              />
            </div>
            
            <button 
              className="w-full h-12 bg-primary hover:bg-primary/90 text-on-primary font-label-md text-label-md rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 mt-space-lg disabled:opacity-50" 
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {tab === 'signin' ? 'Sign In' : 'Create Account'}
                  <span className="material-symbols-outlined">arrow_forward</span>
                </>
              )}
            </button>
          </form>
          
          {/* Social Logins */}
          <div className="mt-space-xl pt-space-xl border-t border-outline-variant">
            <p className="font-label-sm text-label-sm text-on-surface-variant text-center mb-space-md uppercase tracking-wider">Or continue with</p>
            <div className="space-y-space-sm">
              <button className="w-full h-12 bg-surface-container-lowest border border-outline-variant hover:bg-surface-container-low text-on-surface font-label-md text-label-md rounded-lg transition-colors flex items-center justify-center gap-3" type="button">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                Google
              </button>
              <button className="w-full h-12 bg-[#24292e] hover:bg-[#1b1f23] text-white font-label-md text-label-md rounded-lg transition-colors flex items-center justify-center gap-3" type="button">
                <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path>
                </svg>
                GitHub
              </button>
            </div>
          </div>
          <p className="font-body-md text-label-sm text-center text-on-surface-variant mt-space-lg px-space-md">
            By continuing, you agree to our <Link className="text-primary hover:underline" href="#">Terms of Service</Link> and <Link className="text-primary hover:underline" href="#">Privacy Policy</Link>.
          </p>
        </div>
      </main>
      
      {/* Footer - Hidden on mobile for cleaner auth flow, shown on md+ */}
      <footer className="hidden md:flex fixed bottom-0 w-full py-space-md px-gutter justify-between items-center text-on-surface-variant z-10">
        <p className="font-label-sm text-label-sm">© 2024 Finance-Management. All rights reserved.</p>
        <div className="flex gap-space-md font-label-sm text-label-sm">
          <Link className="hover:text-primary transition-colors" href="#">Support</Link>
          <Link className="hover:text-primary transition-colors" href="#">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
