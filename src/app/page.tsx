import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col pt-16">
      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-gutter h-16 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md shadow-sm dark:shadow-none">
        <div className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">
          Finance-Management
        </div>
        <div className="hidden md:flex items-center gap-space-lg font-label-md text-label-md">
          <Link href="#" className="text-primary dark:text-primary-fixed font-bold border-b-2 border-primary dark:border-primary-fixed pb-1 hover:text-primary dark:hover:text-primary-fixed transition-colors active:scale-95 transition-transform">Features</Link>
          <Link href="#" className="text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed transition-colors active:scale-95 transition-transform">Pricing</Link>
          <Link href="#" className="text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed transition-colors active:scale-95 transition-transform">About</Link>
        </div>
        <div className="flex items-center gap-space-sm font-label-md text-label-md">
          <Link href="/login" className="text-primary dark:text-primary-fixed px-4 py-2 hover:bg-surface-container-low rounded-lg transition-colors active:scale-95 transition-transform hidden sm:block">
            Login
          </Link>
          <Link href="/login" className="bg-primary text-on-primary px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors shadow-sm active:scale-95 transition-transform font-bold inline-flex">
            Get Started
          </Link>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-space-3xl pb-space-2xl md:pt-[120px] md:pb-space-3xl px-margin-mobile md:px-gutter max-w-container-max mx-auto overflow-hidden flex flex-col md:flex-row items-center gap-space-xl md:gap-space-2xl">
          <div className="flex-1 z-10 flex flex-col items-start gap-space-lg">
            <h1 className="font-display-lg text-display-lg text-on-background max-w-2xl">
              Take control of your money with smart AI insights.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Finance-Management is your sophisticated advisor, turning complex financial data into clear, actionable steps for a wealthier future.
            </p>
            <div className="flex flex-col sm:flex-row gap-space-md w-full sm:w-auto mt-space-sm">
              <Link href="/login" className="bg-primary text-on-primary h-12 px-8 rounded-lg font-label-md text-label-md hover:bg-primary/90 transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-space-xs">
                Get Started <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>arrow_forward</span>
              </Link>
              <Link href="/login" className="border border-outline-variant text-on-background h-12 px-8 rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-colors active:scale-95 flex items-center justify-center">
                Log In
              </Link>
            </div>
          </div>
          <div className="flex-1 relative w-full aspect-square md:aspect-[4/3] max-w-lg rounded-2xl overflow-hidden shadow-[0px_20px_50px_rgba(0,0,0,0.1)] border border-outline-variant/30 bg-surface z-10">
            {/* Using a regular img tag to avoid needing exact width/height logic for the mockup for now */}
            <img 
              alt="Dashboard Mockup" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD24pdUwDk9hK7MsvYL6q12ocxlZ2ICJ_-RBGnDZ6TF4BknUSbrv5TYRMkgKOwSKZ5Qvc5FZOdhMsj6VwCR7CSIz5lOKxEyzkoyjrqNsFEi7N_zcWG45by-f--8wY_193r_VuwC-WKtCKCBXCxb1xZPIuxSnz4XY3tsUKg86YqGIz6OsTkaN_pL_FCmGr_-MZWd97VOPCLgg0groAlLToO8BlQNgogiMpX4B1Zraj300ljFVqMKHHyGyQ8INzjlGmBhXeKW-Z3kMd-"
            />
            {/* Floating Element overlay for depth */}
            <div className="absolute -bottom-6 -left-6 bg-surface p-space-md rounded-xl shadow-[0px_10px_30px_rgba(0,0,0,0.06)] border border-outline-variant/20 flex items-center gap-space-md backdrop-blur-md bg-white/90">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>trending_up</span>
              </div>
              <div>
                <div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Net Worth Growth</div>
                <div className="font-headline-md text-headline-md text-on-background">+24.5%</div>
              </div>
            </div>
          </div>
          {/* Abstract Background Shapes */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-0"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl -z-0"></div>
        </section>

        {/* Features Section (Bento Grid Style) */}
        <section className="py-space-3xl px-margin-mobile md:px-gutter max-w-container-max mx-auto bg-surface-container-lowest relative z-10">
          <div className="text-center mb-space-2xl max-w-2xl mx-auto">
            <h2 className="font-headline-lg text-headline-lg text-on-background mb-space-sm">Everything you need to thrive.</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">A complete suite of tools designed to simplify your financial life and accelerate your goals.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {/* Feature 1: Easy Tracking */}
            <div className="bg-surface rounded-xl p-space-lg shadow-[0px_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0px_10px_30px_rgba(0,0,0,0.06)] transition-shadow border border-outline-variant/20 flex flex-col gap-space-md h-full">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>query_stats</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background">Easy Tracking</h3>
              <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
                Monitor every cent with minimal effort. Connect your accounts once and let our system automatically categorize and track your spending patterns in real-time.
              </p>
            </div>
            {/* Feature 2: Fixed Expenses */}
            <div className="bg-surface rounded-xl p-space-lg shadow-[0px_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0px_10px_30px_rgba(0,0,0,0.06)] transition-shadow border border-outline-variant/20 flex flex-col gap-space-md h-full md:translate-y-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>event_upcoming</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background">Fixed Expenses</h3>
              <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
                Never miss a bill with automated tracking. Anticipate your recurring costs before they hit, ensuring you always have the right amount of liquidity available.
              </p>
            </div>
            {/* Feature 3: AI Insights */}
            <div className="bg-surface rounded-xl p-space-lg shadow-[0px_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0px_10px_30px_rgba(0,0,0,0.06)] transition-shadow border border-outline-variant/20 flex flex-col gap-space-md h-full md:translate-y-8 bg-gradient-to-br from-surface to-primary/5">
              <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center text-on-primary-container">
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>psychology</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background">AI Financial Insights</h3>
              <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
                Get personalized advice to grow your wealth. Our sophisticated AI analyzes your habits to suggest realistic optimization strategies tailored strictly to you.
              </p>
            </div>
          </div>
        </section>

        {/* Trust Signals / Social Proof */}
        <section className="py-space-2xl px-margin-mobile md:px-gutter max-w-container-max mx-auto border-t border-outline-variant/20">
          <p className="font-label-sm text-label-sm text-on-surface-variant text-center uppercase tracking-widest mb-space-lg">Trusted by forward-thinking individuals</p>
          <div className="flex flex-wrap justify-center items-center gap-space-2xl opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="font-headline-md text-headline-md font-bold text-on-background">TechCrunch</span>
            <span className="font-headline-md text-headline-md font-bold text-on-background">Forbes</span>
            <span className="font-headline-md text-headline-md font-bold text-on-background">Wired</span>
            <span className="font-headline-md text-headline-md font-bold text-on-background">FastCompany</span>
          </div>
        </section>
      </main>

      {/* Footer Component */}
      <footer className="w-full py-space-xl px-margin-mobile md:px-gutter flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto bg-surface-container-lowest dark:bg-on-background border-t border-outline-variant dark:border-outline flat no shadows mt-auto">
        <div className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed mb-space-md md:mb-0">
          Finance-Management
        </div>
        <div className="flex items-center gap-space-lg mb-space-md md:mb-0 font-label-sm text-label-sm">
          <Link className="text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed Standard link hover transition-colors" href="#">Privacy Policy</Link>
          <Link className="text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed Standard link hover transition-colors" href="#">Terms of Service</Link>
          <Link className="text-on-surface-variant dark:text-outline hover:text-primary dark:hover:text-primary-fixed Standard link hover transition-colors" href="#">Support</Link>
        </div>
        <div className="font-body-md text-body-md text-on-surface-variant dark:text-outline text-center md:text-right">
          © 2024 Finance-Management. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
