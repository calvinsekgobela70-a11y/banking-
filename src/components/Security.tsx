import React from 'react';
import { ShieldAlert, KeyRound, Wifi, AlertTriangle } from 'lucide-react';

export default function Security() {
  const securityTips = [
    {
      icon: <KeyRound className="w-6 h-6 text-indigo-600" />,
      title: 'Use Strong, Unique Passwords',
      description: 'Create a password specifically for your bank account. Use a mix of letters, numbers, and symbols. Never use obvious information like birthdates.',
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-indigo-600" />,
      title: 'Enable Two-Factor Authentication (2FA)',
      description: 'Require a code sent to your phone or email in addition to your password to log in. This stops most unauthorized access attempts.',
    },
    {
      icon: <Wifi className="w-6 h-6 text-indigo-600" />,
      title: 'Avoid Public Wi-Fi for Banking',
      description: 'Never log into your bank account on coffee shop, airport, or hotel Wi-Fi. Use your cellular data or a secure home network instead.',
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-indigo-600" />,
      title: 'Beware of Phishing Scams',
      description: 'Banks will never email or text you asking for your password or PIN. If you get a suspicious message, call your bank directly using the number on your card.',
    },
  ];

  return (
    <section id="security" className="py-20 bg-indigo-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Staying Safe Online</h2>
          <p className="text-lg text-indigo-200">
            Security is the most common concern for new online banking users. While banks use bank-level encryption, your personal habits are the first line of defense.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {securityTips.map((tip, index) => (
            <div key={index} className="bg-indigo-800/50 p-8 rounded-2xl border border-indigo-700/50 hover:bg-indigo-800 transition-colors">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                {tip.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{tip.title}</h3>
              <p className="text-indigo-200 leading-relaxed">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 p-6 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <div className="flex-shrink-0 w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
             <AlertTriangle className="w-6 h-6 text-yellow-400" />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-yellow-400 mb-1">Golden Rule of Online Banking</h4>
            <p className="text-indigo-100">
              When in doubt, log out. If a website looks strange, or if you receive a suspicious call claiming to be your bank, hang up and call the official number on the back of your debit card.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
