import React from 'react';
import { Search, UserPlus, CreditCard, Send } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <UserPlus className="w-6 h-6 text-blue-600" />,
      title: '1. Register for Access',
      description: 'Visit your bank\'s website or download their app. You\'ll need your account number, Social Security number, and basic personal info to create a secure login profile.',
    },
    {
      icon: <Search className="w-6 h-6 text-blue-600" />,
      title: '2. Explore the Dashboard',
      description: 'Once logged in, you\'ll see your main dashboard showing all your linked accounts, current balances, and recent transaction history.',
    },
    {
      icon: <Send className="w-6 h-6 text-blue-600" />,
      title: '3. Perform Actions',
      description: 'Use the navigation menu to transfer money between accounts, set up recurring bill payments, or send money to friends.',
    },
    {
      icon: <CreditCard className="w-6 h-6 text-blue-600" />,
      title: '4. Manage Services',
      description: 'Order new checks, request a replacement debit card, or set up travel alerts directly through the self-service portal.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">How Does Online Banking Work?</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Getting started with online banking is simpler than you might think. It essentially creates a secure digital portal to the services you would normally access inside a physical branch.
            </p>
            
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-inner">
               <img 
                 src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                 alt="Person using a mobile banking app" 
                 className="rounded-2xl shadow-lg w-full object-cover h-[500px]"
               />
               <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                 <h4 className="font-semibold text-slate-900 mb-2">Pro Tip for Beginners</h4>
                 <p className="text-slate-600 text-sm">
                   Start small. Just log in to view your balance for a few days until you feel comfortable. Then, try making a small transfer between your own checking and savings accounts before tackling bill pay.
                 </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
