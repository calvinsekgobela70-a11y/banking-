import React from 'react';
import { PlayCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-blue-50/50 -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            Your guide to digital finance
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
            Master Your Finances with <span className="text-blue-600">Online Banking</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed max-w-3xl mx-auto">
            Discover how easy, secure, and convenient managing your money can be. Learn the essentials of online banking and take control of your financial future today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 text-lg"
            >
              Start Learning
            </a>
            <a
              href="#security"
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors border border-slate-200 shadow-sm flex items-center justify-center gap-2 text-lg"
            >
              <PlayCircle className="w-5 h-5" />
              Security First
            </a>
          </div>
        </div>

        <div className="mt-20 relative max-w-5xl mx-auto">
          <div className="aspect-[16/9] rounded-2xl bg-slate-900 shadow-2xl overflow-hidden relative border border-slate-800">
            {/* Abstract representation of a banking app dashboard */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 p-8">
              <div className="h-full w-full border border-slate-700/50 rounded-xl bg-slate-800/50 backdrop-blur p-6 flex flex-col gap-6">
                <div className="flex justify-between items-center pb-6 border-b border-slate-700/50">
                  <div className="w-32 h-6 bg-slate-700 rounded-md" />
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-full" />
                    <div className="w-8 h-8 bg-slate-700 rounded-full" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="col-span-1 md:col-span-2 space-y-6">
                    <div className="h-40 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl border border-blue-500/30 p-6 flex flex-col justify-end">
                      <div className="w-24 h-4 bg-blue-500/50 rounded mb-2" />
                      <div className="w-48 h-8 bg-white/20 rounded" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-24 bg-slate-700/50 rounded-xl" />
                      <div className="h-24 bg-slate-700/50 rounded-xl" />
                    </div>
                  </div>
                  <div className="col-span-1 bg-slate-700/30 rounded-xl p-6 flex flex-col gap-4">
                     <div className="w-full h-4 bg-slate-700 rounded" />
                     <div className="w-3/4 h-4 bg-slate-700 rounded" />
                     <div className="w-full h-4 bg-slate-700 rounded" />
                     <div className="w-5/6 h-4 bg-slate-700 rounded mt-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
