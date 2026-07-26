import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const faqs = [
    {
      question: 'Is online banking free?',
      answer: 'Yes, almost all banks offer online and mobile banking as a free service to their account holders. Some specific services, like expedited bill payments or outgoing wire transfers, might have standard fees associated with them.',
    },
    {
      question: 'What if I forget my password?',
      answer: 'You can easily reset it using the "Forgot Password" link on the login page. You will typically need to verify your identity using a code sent to your email or phone, and by answering security questions or providing account details.',
    },
    {
      question: 'Can I deposit checks online?',
      answer: 'Yes! Most mobile banking apps have a "Mobile Check Deposit" feature. You simply endorse the back of the check, take a picture of the front and back using the app, and enter the amount. The funds will process similarly to an ATM deposit.',
    },
    {
      question: 'Is my money safe if my phone gets stolen?',
      answer: 'Yes. The mobile banking app itself requires a password, PIN, or biometric login (like Face ID or fingerprint) to open. Your account information is not stored directly on your phone. If your phone is stolen, you should log into your bank from a computer and change your password as a precaution.',
    },
    {
      question: 'Do I still need to visit a physical branch?',
      answer: 'Rarely. You can do about 95% of your daily banking online. You might only need a branch for withdrawing large amounts of cash, getting a cashier\'s check, or setting up complex accounts or loans where you prefer face-to-face assistance.',
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-600">Common questions about getting started with digital banking.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white border rounded-xl overflow-hidden transition-colors ${openIndex === index ? 'border-blue-200' : 'border-slate-200'}`}
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-slate-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-blue-600 flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-slate-400 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
