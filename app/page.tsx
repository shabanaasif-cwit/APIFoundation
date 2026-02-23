// app/page.tsx
import Link from "next/link";

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-24 text-center px-4">
        <div className="max-w-3xl">
          <h1 className="text-6xl font-black tracking-tighter text-black sm:text-7xl">
            API <span className="text-blue-600">Foundation</span>
          </h1>
          <p className="mt-8 text-xl text-slate-600 leading-relaxed">
            A high-performance Next.js blueprint. Built for speed, 
            type-safety, and absolute data integrity.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/project"
              className="w-full sm:w-auto rounded-full bg-black px-8 py-4 text-sm font-bold text-white hover:bg-slate-800 transition-all shadow-lg"
            >
              Get Started
            </Link>
            <Link 
              href="/docs" 
              className="w-full sm:w-auto rounded-full border border-slate-200 bg-white px-8 py-4 text-sm font-bold text-black hover:bg-slate-50 transition-all"
            >
              View Docs
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section - White BG with Subtle Borders */}
      <section className="container mx-auto max-w-6xl px-4 py-16 cursor-pointer">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {/* Feature 1 */}
          <div className="group p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-blue-200 transition-colors ">
            <div className="mb-4 text-blue-600 font-bold uppercase tracking-widest text-xs">Step 06</div>
            <h3 className="text-xl font-bold mb-2">Relational Joins</h3>
            <p className="text-slate-600 text-sm leading-6">
              Optimized Prisma services that handle complex data relations with zero overhead.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-blue-200 transition-colors">
            <div className="mb-4 text-blue-600 font-bold uppercase tracking-widest text-xs">Step 08</div>
            <h3 className="text-xl font-bold mb-2">Live Benchmark</h3>
            <p className="text-slate-600 text-sm leading-6">
              Integrated performance monitoring to ensure your API remains lighting fast under load.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-blue-200 transition-colors">
            <div className="mb-4 text-blue-600 font-bold uppercase tracking-widest text-xs">Step 09</div>
            <h3 className="text-xl font-bold mb-2">ACID Transactions</h3>
            <p className="text-slate-600 text-sm leading-6">
              Bulletproof data integrity using Prisma $transactions for multi-model operations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
