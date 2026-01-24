import React from 'react';

const DeliveryPage = () => {
  return (
    <div className="max-w-4xl mx-auto py-20 px-4">
      <h1 className="text-4xl font-serif text-brand-plum dark:text-white mb-8 italic">Delivery & Shipping</h1>
      <div className="prose prose-stone dark:prose-invert max-w-none space-y-8 text-gray-600 dark:text-gray-300">
        <section>
          <h2 className="text-xl font-bold text-brand-plum dark:text-brand-pink uppercase tracking-widest">White Glove Service</h2>
          <p>Every piece from LuxeJewels is handled with the utmost care. We offer complimentary, fully insured shipping on all orders worldwide.</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-y py-8 dark:border-white/10">
          <div>
            <h3 className="font-bold text-brand-plum dark:text-white">Processing Time</h3>
            <p>Ready-to-wear pieces: 2-3 business days.<br/>Bespoke creations: 4-6 weeks.</p>
          </div>
          <div>
            <h3 className="font-bold text-brand-plum dark:text-white">Packaging</h3>
            <p>Each order arrives in our signature velvet-lined vault box with a Certificate of Authenticity.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-brand-plum dark:text-brand-pink uppercase tracking-widest">Tracking</h2>
          <p>Once your order has been dispatched, you will receive a secure tracking number via email to monitor your delivery in real-time.</p>
        </section>
      </div>
    </div>
  );
};

export default DeliveryPage;