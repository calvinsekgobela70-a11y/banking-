import React from 'react';
import { ShieldCheck, Smartphone, Clock, TrendingUp, CreditCard, Lock } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: '24/7 Accessibility',
      description: 'Check your balance, transfer funds, or pay bills anytime, anywhere. No need to wait for branch hours.',
    },
    {
      icon: <Smartphone className="w-8 h-8 text-blue-600" />,
      title: 'Ultimate Convenience',
      description: 'Manage your finances directly from your smartphone, tablet, or computer from the comfort of your home.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      title: 'Enhanced Security',
      description: 'Benefit from multi-factor authentication, biometric logins, and real-time fraud monitoring.',
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
      title: 'Financial Tracking',
      description: 'Easily track spending patterns, set budgets, and monitor your savings goals with built-in tools.',
    },
    {
      icon: <CreditCard className="w-8 h-8 text-blue-600" />,
      title: 'Instant Transfers',
      description: 'Send and receive money instantly to friends, family, or other accounts with ease.',
    },
    {
      icon: <Lock className="w-8 h-8 text-blue-600" />,
      title: 'Card Management',
      description: 'Temporarily lock or unlock your debit and credit cards directly from the app if you misplace them.',
    },
  ];

  return (
    <section id="benefits" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Switch to Online Banking?</h2>
          <p className="text-lg text-slate-600">
            Online banking transforms how you manage your money, offering unparalleled convenience, speed, and security compared to traditional branch banking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{benefit.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
