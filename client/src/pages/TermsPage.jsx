import React from 'react';

const TermsPage = () => {
  return (
    <div className="max-w-4xl mx-auto py-20 px-4 bg-white dark:bg-[#120B0D]">
      <h1 className="text-4xl font-serif text-brand-plum dark:text-white mb-12">Terms of Service</h1>
      <div className="space-y-10 text-sm tracking-wide leading-relaxed text-gray-500 dark:text-gray-400">
        <div className="border-l-2 border-brand-pink pl-6">
          <h2 className="text-lg font-bold text-brand-plum dark:text-white mb-2">1. Authenticity Guarantee</h2>
          <p>All gemstones and precious metals sold are guaranteed authentic. We do not accept responsibility for items modified by third-party jewelers.</p>
        </div>

        <div className="border-l-2 border-brand-pink pl-6">
          <h2 className="text-lg font-bold text-brand-plum dark:text-white mb-2">2. Pricing & Payments</h2>
          <p>We reserve the right to adjust pricing based on the fluctuating market value of gold and diamonds. All transactions are processed in USD.</p>
        </div>

        <div className="border-l-2 border-brand-pink pl-6">
          <h2 className="text-lg font-bold text-brand-plum dark:text-white mb-2">3. Intellectual Property</h2>
          <p>The designs and imagery showcased on this boutique are the exclusive property of LuxeJewels and may not be reproduced without written consent.</p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;