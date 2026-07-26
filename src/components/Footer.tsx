import React from 'react';
import { Building2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">BankingHub</span>
            </div>
            <p className="text-slate-400 max-w-sm mx-auto md:mx-0">
              Empowering individuals with the knowledge and confidence to take control of their financial lives through digital banking solutions.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Learn More</h4>
            <ul className="space-y-2">
              <li><a href="#benefits" className="text-slate-400 hover:text-blue-400 transition-colors">Benefits of Online Banking</a></li>
              <li><a href="#how-it-works" className="text-slate-400 hover:text-blue-400 transition-colors">Getting Started Guide</a></li>
              <li><a href="#security" className="text-slate-400 hover:text-blue-400 transition-colors">Security Best Practices</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Legal & Notice</h4>
            <p className="text-slate-400 text-sm">
              This website is for educational purposes only and does not represent a specific financial institution. Always verify security features directly with your bank.
            </p>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} BankingHub Educational Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
