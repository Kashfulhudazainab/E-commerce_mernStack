import React from 'react';

const PrivacyPage = () => {
  return (
    <div className="max-w-4xl mx-auto py-20 px-4">
      <h1 className="text-4xl font-serif text-brand-plum dark:text-white mb-8 italic">Privacy Policy</h1>
      <div className="bg-gray-50 dark:bg-white/5 p-8 rounded-2xl border border-gray-100 dark:border-white/5">
        <p className="mb-6 italic text-brand-plum dark:text-brand-pink">"Your privacy is the ultimate luxury."</p>
        
        <div className="space-y-6 text-gray-600 dark:text-gray-300">
          <p><strong>Information Collection:</strong> We only collect information necessary to process your orders and provide a personalized shopping experience (Name, Email, Address).</p>
          
          <p><strong>Security:</strong> We utilize industry-standard SSL encryption and secure payment gateways (Stripe/PayPal) to ensure your financial data never touches our servers.</p>
          
          <p><strong>Cookies:</strong> We use cookies to remember the items in your shopping bag and to analyze site traffic for better service.</p>
          
          <p className="pt-6 border-t dark:border-white/10 text-xs">Last updated: January 2026</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;